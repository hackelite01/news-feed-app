import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

import { HiOutlineMagnifyingGlass } from "react-icons/hi2";
import { CiLogout } from "react-icons/ci";

import {
  Button,
  Card,
  CardBody,
  Divider,
  Image,
  Input,
  Pagination,
  Radio,
  RadioGroup,
  Spinner,
} from "@nextui-org/react";

import AppLogo from "../assets/logo.png";
import {
  calculateTotalPages,
  filterNewsByCriteria,
  logOut,
} from "../utils/utils";
import { getPreferences, updatePreferences } from "../api/user";
import { getFilteredNews } from "../api/news";
import NewsCard from "../components/NewsCard";

export default function Home() {
  const [newsData, setNewsData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(
    Math.ceil(newsData.length / itemsPerPage)
  );

  const [userPreferences, setUserPreferences] = useState({
    country: "",
    category: "",
    apiSource: "",
  });

  const handleRadioChange = (event) => {
    const { name, value } = event.target;
    setUserPreferences({
      ...userPreferences,
      [name]: value,
    });
  };

  const filterNews = useCallback(() => {
    return filterNewsByCriteria(newsData, searchQuery);
  }, [newsData, searchQuery]);

  const handleSavePreferences = () => {
    try {
      updatePreferences(userPreferences).then((response) => {
        toast.success("Successfully updated user preferences");
      });
    } catch (error) {
      toast.error("Something went wrong when updating user preferences");
    }
  };

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const filteredNews = filterNews(newsData, searchQuery);
  const currentNews = filteredNews.slice(indexOfFirstItem, indexOfLastItem);

  useEffect(() => {
    setIsLoading(true);
    getPreferences()
      .then((response) => {
        setUserPreferences(response.data);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        toast.error("Could not get user preferences.");
      });
  }, []);

  useEffect(() => {
    setIsLoading(true);
    if (
      !userPreferences.country ||
      !userPreferences.category ||
      !userPreferences.apiSource
    ) {
      return;
    }
    getFilteredNews(userPreferences)
      .then((response) => {
        setNewsData(response.data);
        setIsLoading(false);
      })
      .catch((error) => {
        setIsLoading(false);
        toast.error("Something went wrong when retrieving news.");
      });
  }, [userPreferences]);

  useEffect(() => {
    const updatedTotalPages = calculateTotalPages(filteredNews, itemsPerPage);
    setTotalPages(updatedTotalPages);
    if (currentPage > updatedTotalPages) {
      setCurrentPage(1);
    }
  }, [searchQuery, filteredNews, itemsPerPage, currentPage]);

  return (
    <div className="h-screen flex flex-col font-spartan bg-gradient-to-br from-blue-50 via-white to-slate-50">
      {/* Professional Header */}
      <div className="bg-white shadow-md border-b border-slate-200">
        <div className="flex justify-between items-center px-6 py-4">
          <div className="basis-4/12 xl:basis-3/12 2xl:basis-2/12 flex justify-center">
            <div className="flex items-center gap-3">
              <div className="bg-blue-500 p-2 rounded-lg shadow-md">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"></path>
                  <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"></path>
                </svg>
              </div>
              <div className="text-slate-800">
                <h1 className="text-2xl font-bold tracking-tight">TrustNews</h1>
                <p className="text-xs text-blue-600">Reliable. Verified. Trusted.</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-slate-700">Trusted Source</span>
            </div>
            <Button
              color="default"
              variant="solid"
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold shadow-md hover:shadow-lg transition-all duration-300 border border-slate-300"
              startContent={<CiLogout size={20} />}
              onClick={logOut}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row w-full h-full overflow-hidden">
        {/* Professional Sidebar */}
        <div className="basis-4/12 xl:basis-3/12 2xl:basis-2/12 bg-white shadow-lg border-r border-slate-200 overflow-y-auto">
          <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 shadow-md z-10 border-b-2 border-blue-700">
            <h2 className="font-bold text-xl mb-1 flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd"></path>
              </svg>
              Filter Options
            </h2>
            <p className="text-sm text-blue-100">Customize your news experience</p>
          </div>
          
          <div className="p-4 space-y-4">
            {/* Language Filter */}
            <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 border border-slate-200 hover:border-blue-300 bg-white">
              <CardBody className="p-5">
                <RadioGroup
                  label={
                    <span className="text-base font-bold text-slate-800 flex items-center gap-2 mb-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><span>Language</span>
                    </span>
                  }
                  color="primary"
                  value={userPreferences.country}
                  name="country"
                  classNames={{ wrapper: "gap-3" }}
                >
                  <Radio value="en" onChange={handleRadioChange} classNames={{ label: "text-slate-700" }}>
                    English
                  </Radio>
                  <Radio value="fr" onChange={handleRadioChange} classNames={{ label: "text-slate-700" }}>
                    French
                  </Radio>
                  <Radio value="tr" onChange={handleRadioChange} classNames={{ label: "text-slate-700" }}>
                    Turkish
                  </Radio>
                </RadioGroup>
              </CardBody>
            </Card>

            {/* Category Filter */}
            <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 border border-slate-200 hover:border-blue-300 bg-white">
              <CardBody className="p-5">
                <RadioGroup
                  label={
                    <span className="text-base font-bold text-slate-800 flex items-center gap-2 mb-2">
                      <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg><span>Category</span>
                    </span>
                  }
                  color="primary"
                  value={userPreferences.category}
                  name="category"
                  classNames={{ wrapper: "grid grid-cols-2 gap-2" }}
                >
                  <Radio value="general" onChange={handleRadioChange} classNames={{ label: "text-slate-700 text-sm" }}>
                    General
                  </Radio>
                  <Radio value="technology" onChange={handleRadioChange} classNames={{ label: "text-slate-700 text-sm" }}>
                    Technology
                  </Radio>
                  <Radio value="business" onChange={handleRadioChange} classNames={{ label: "text-slate-700 text-sm" }}>
                    Business
                  </Radio>
                  <Radio value="science" onChange={handleRadioChange} classNames={{ label: "text-slate-700 text-sm" }}>
                    Science
                  </Radio>
                  <Radio value="sports" onChange={handleRadioChange} classNames={{ label: "text-slate-700 text-sm" }}>
                    Sports
                  </Radio>
                  <Radio value="health" onChange={handleRadioChange} classNames={{ label: "text-slate-700 text-sm" }}>
                    Health
                  </Radio>
                  <Radio
                    value="entertainment"
                    onChange={handleRadioChange}
                    classNames={{
                      label: "text-slate-700 text-sm text-ellipsis overflow-hidden",
                    }}
                  >
                    Entertainment
                  </Radio>
                </RadioGroup>
              </CardBody>
            </Card>

            {/* Trusted Sources Filter */}
            <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 border border-slate-200 hover:border-blue-300 bg-white">
              <CardBody className="p-5">
                <RadioGroup
                  label={
                    <span className="text-base font-bold text-slate-800 flex items-center gap-2 mb-2">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg><span>Trusted Sources</span>
                    </span>
                  }
                  color="primary"
                  value={userPreferences.apiSource}
                  name="apiSource"
                  classNames={{ wrapper: "max-h-[340px] overflow-y-auto pr-2" }}
                >
                  <Radio value="all" onChange={handleRadioChange} classNames={{ label: "font-bold text-slate-800" }}>
                    All Verified Sources
                  </Radio>
                  <Divider className="my-3 bg-slate-200" />
                  <p className="text-xs text-slate-500 font-bold mb-2 uppercase tracking-wide">Premium Sources (Free)</p>
                  <Radio value="BBC" onChange={handleRadioChange} classNames={{ label: "text-slate-700" }}>
                    <span className="flex items-center gap-1.5">
                      <span className="text-blue-600 font-medium">BBC</span>
                      <span className="text-xs text-slate-500">â€¢ Global News</span>
                    </span>
                  </Radio>
                  <Radio value="CNN" onChange={handleRadioChange} classNames={{ label: "text-slate-700" }}>
                    <span className="flex items-center gap-1.5">
                      <span className="text-blue-600 font-medium">CNN</span>
                      <span className="text-xs text-slate-500">â€¢ Breaking News</span>
                    </span>
                  </Radio>
                  <Radio value="Reuters" onChange={handleRadioChange} classNames={{ label: "text-slate-700" }}>
                    <span className="flex items-center gap-1.5">
                      <span className="text-blue-600 font-medium">Reuters</span>
                      <span className="text-xs text-slate-500">â€¢ Business</span>
                    </span>
                  </Radio>
                  <Radio value="AlJazeera" onChange={handleRadioChange} classNames={{ label: "text-slate-700" }}>
                    <span className="flex items-center gap-1.5">
                      <span className="text-blue-600 font-medium">Al Jazeera</span>
                      <span className="text-xs text-slate-500">â€¢ International</span>
                    </span>
                  </Radio>
                  <Radio value="NPR" onChange={handleRadioChange} classNames={{ label: "text-slate-700" }}>
                    <span className="flex items-center gap-1.5">
                      <span className="text-blue-600 font-medium">NPR</span>
                      <span className="text-xs text-slate-500">â€¢ In-depth</span>
                    </span>
                  </Radio>
                  <Radio value="TheGuardian" onChange={handleRadioChange} classNames={{ label: "text-slate-700" }}>
                    <span className="flex items-center gap-1.5">
                      <span className="text-blue-600 font-medium">The Guardian</span>
                      <span className="text-xs text-slate-500">â€¢ Analysis</span>
                    </span>
                  </Radio>
                  <Divider className="my-3 bg-slate-200" />
                  <p className="text-xs text-slate-500 font-bold mb-2 uppercase tracking-wide">API Sources</p>
                  <Radio value="NewsAPI" onChange={handleRadioChange} classNames={{ label: "text-slate-600 text-sm" }}>
                    NewsAPI (Key Required)
                  </Radio>
                  <Radio value="GuardianAPI" onChange={handleRadioChange} classNames={{ label: "text-slate-600 text-sm" }}>
                    Guardian API (Key Required)
                  </Radio>
                </RadioGroup>
              </CardBody>
            </Card>

            {/* Professional Save Button */}
            <Button 
              fullWidth 
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border-b-2 border-blue-700"
              onClick={handleSavePreferences}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M7.707 10.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V6h5a2 2 0 012 2v7a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h5v5.586l-1.293-1.293zM9 4a1 1 0 012 0v2H9V4z"></path>
              </svg>
              <span>Save Preferences</span>
            </Button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50">
          {/* Professional Search Bar */}
          <div className="w-full px-5 md:w-[500px] lg:w-[700px] xl:w-[1000px] pt-8 pb-6 md:absolute left-1/2 md:transform md:-translate-x-1/2 md:top-0 z-10">
            <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-1">
              <Input
                type="text"
                placeholder="Search for trusted news articles..."
                labelPlacement="outside"
                startContent={
                  <HiOutlineMagnifyingGlass className="text-blue-600" size={24} />
                }
                size="lg"
                value={searchQuery}
                classNames={{ 
                  inputWrapper: "bg-slate-50 border-2 border-slate-200 focus-within:border-blue-600 transition-colors shadow-sm hover:border-blue-400",
                  input: "text-base text-slate-700 placeholder:text-slate-400"
                }}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* News Grid */}
          <div className="flex flex-col h-full justify-between py-3 px-6 overflow-auto pt-24 md:pt-32">
            {isLoading ? (
              <div className="flex h-full justify-center items-center text-center">
                <div className="flex flex-col items-center gap-4 bg-white p-8 rounded-2xl shadow-xl">
                  <Spinner size="lg" color="primary" />
                  <p className="text-slate-700 font-semibold text-lg">Loading Trusted News...</p>
                  <p className="text-slate-500 text-sm">Verifying sources</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 pb-6">
                {currentNews.length ? (
                  currentNews.map((article, index) => {
                    return <NewsCard article={article} index={index} key={index} />;
                  })
                ) : (
                  <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-lg">
                    <div className="text-6xl mb-4 text-slate-300">
                      <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path>
                      </svg>
                    </div>
                    <p className="text-xl text-slate-700 font-bold">No Articles Found</p>
                    <p className="text-slate-500 mt-2">Try adjusting your filters or search query</p>
                  </div>
                )}
              </div>
            )}

            {/* Professional Pagination */}
            {!isLoading && newsData.length > 0 && (
              <div className="flex flex-col justify-center items-center py-6 bg-white rounded-2xl mb-4 shadow-lg border-2 border-slate-100">
                <Pagination
                  size="lg"
                  total={totalPages}
                  onChange={(newPage) => {
                    setCurrentPage(newPage);
                  }}
                  initialPage={currentPage}
                  color="primary"
                  showControls
                  className="gap-2"
                />
                <p className="text-sm text-slate-600 mt-4 font-medium">
                  Showing <span className="font-bold text-blue-600">{indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredNews.length)}</span> of <span className="font-bold text-blue-600">{filteredNews.length}</span> verified articles
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


