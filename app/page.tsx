"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { Search, Filter, Code, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CompanySelector } from "@/components/company-selector";
import { QuestionCard } from "@/components/question-card";
import { StatsOverview } from "@/components/stats-overview";

interface Question {
  id: string;
  title: string;
  acceptance: number;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  frequency: number;
  link: string;
  topics: string;
  company: string;
  timePeriod: string;
}

const dataCache = new Map<string, Question[]>();
const availableCompaniesCache = new Set<string>();

export default function LeetCodeBrowser() {
  const [questionsByTimePeriod, setQuestionsByTimePeriod] = useState<
    Map<string, Question[]>
  >(new Map());
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCompany, setSelectedCompany] = useState("Google"); // Start with Google instead of "all"
  const [selectedTimePeriod, setSelectedTimePeriod] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [sortBy, setSortBy] = useState("frequency");
  const [availableCompanies, setAvailableCompanies] = useState<string[]>([]);
  const [loadingCompany, setLoadingCompany] = useState("");

  useEffect(() => {
    const discoverCompanies = async () => {
      const potentialCompanies = [
        "Accenture",
        "Accolite",
        "Acko",
        "Activision",
        "Adobe",
        "Affirm",
        "Agoda",
        "Airbnb",
        "Airbus SE",
        "Airtel",
        "Airwallex",
        "Akamai",
        "Akuna Capital",
        "Alibaba",
        "Alation",
        "Algolia",
        "Amazon",
        "AMD",
        "American Express",
        "Amplitude",
        "Anaplan",
        "Anduril",
        "Anthropic",
        "AON",
        "Apple",
        "Arcesium",
        "Arista Networks",
        "Asana",
        "Atlassian",
        "Audible",
        "Avalara",
        "Avito",
        "Axon",
        "Baidu",
        "Bank of America",
        "Barclays",
        "Bayer",
        "Belvedere Trading",
        "Binance",
        "BlackRock",
        "Blizzard",
        "Bloomberg",
        "Bolt",
        "Booking.com",
        "Bosch",
        "Box",
        "BP",
        "Braze",
        "Brex",
        "Bridgewater Associates",
        "ByteDance",
        "C3 IoT",
        "Cadence",
        "Canonical",
        "Capgemini",
        "Capital One",
        "Careem",
        "Cargill",
        "Carta",
        "Cashfree",
        "Cisco",
        "Citadel",
        "Citrix",
        "Cloudera",
        "Cloudflare",
        "Cloudkitchens",
        "Cloudstrike",
        "Codenation",
        "Coinbase",
        "Commvault",
        "Confluent",
        "Coupang",
        "Coursera",
        "Cred",
        "Credit Suisse",
        "Cruise Automation",
        "Databricks",
        "Datadog",
        "DE Shaw",
        "Dell",
        "Deloitte",
        "Deutsche Bank",
        "DHL",
        "DiDi",
        "DirectI",
        "Discord",
        "Disney",
        "DoorDash",
        "Dropbox",
        "DRW",
        "Dunzo",
        "eBay",
        "Elastic",
        "Electronic Arts",
        "Ericsson",
        "Etsy",
        "Expedia",
        "Experian",
        "ExxonMobil",
        "Facebook",
        "Factset",
        "Fanatics",
        "Farfetch",
        "Fastly",
        "FedEx",
        "Figma",
        "Flipkart",
        "Ford",
        "Fortinet",
        "Freshworks",
        "Garena",
        "GE Digital",
        "Genpact",
        "Gilead Sciences",
        "GitHub",
        "GitLab",
        "Goldman Sachs",
        "Google",
        "GoPro",
        "Grab",
        "Grammarly",
        "Groupon",
        "Groww",
        "Grubhub",
        "Guidewire",
        "Hackerrank",
        "Hashicorp",
        "HBO",
        "Hedera Hashgraph",
        "Here Technologies",
        "Hike",
        "Honeywell",
        "Hotstar",
        "HP",
        "HSBC",
        "Hulu",
        "Huawei",
        "HubSpot",
        "IBM",
        "ICICI Bank",
        "IDEO",
        "IIT Bombay",
        "Imgur",
        "Indeed",
        "Infosys",
        "ING",
        "Inmobi",
        "Instagram",
        "Intel",
        "Intuit",
        "ION Trading",
        "iPhone",
        "IXL",
        "Jio",
        "JP Morgan",
        "Juniper Networks",
        "Kakao",
        "Karat",
        "Keka",
        "Khan Academy",
        "Kite",
        "Klarna",
        "Koo",
        "Kpmg",
        "Kronos",
        "Kuaishou",
        "Kuvera",
        "Leap Motion",
        "LeetCode",
        "Lendingkart",
        "Lexmark",
        "LG",
        "Lime",
        "LINE",
        "LinkedIn",
        "Livongo",
        "Lockheed Martin",
        "Lyft",
        "MAQ Software",
        "MakeMyTrip",
        "Maq Software",
        "Mathworks",
        "McKinsey",
        "Media.net",
        "Meesho",
        "Mercari",
        "Merck",
        "Meta",
        "Microsoft",
        "Mindtree",
        "Mintra",
        "Miro",
        "Moody's Analytics",
        "Morgan Stanley",
        "Motorola",
        "Mozilla",
        "Myntra",
        "Nagarro",
        "Navi",
        "NCR",
        "NEC",
        "Netflix",
        "Netskope",
        "New Relic",
        "Nexus",
        "Nike",
        "Niantic",
        "Nokia",
        "Notion",
        "Novartis",
        "Nvidia",
        "Nutanix",
        "OLA",
        "OnePlus",
        "OpenAI",
        "OpenTable",
        "Opera",
        "Oracle",
        "Orange",
        "Orcale",
        "Palantir",
        "Patreon",
        "PayPal",
        "Paytm",
        "Paypal",
        "PDD Holdings",
        "Peloton",
        "Persistent",
        "PhonePe",
        "Pinterest",
        "Pivotal",
        "Pocket Gems",
        "Postmates",
        "Pramp",
        "PricewaterhouseCoopers",
        "Primer",
        "Procore",
        "Publicis Sapient",
        "Pure Storage",
        "PwC",
        "Qualcomm",
        "Qualtrics",
        "Quantcast",
        "Quora",
        "Rackspace",
        "Rakuten",
        "Razorpay",
        "Reddit",
        "Redfin",
        "RedHat",
        "Rippling",
        "Rivian",
        "Roblox",
        "Roku",
        "Rubrik",
        "Sage",
        "Salesforce",
        "Samsung",
        "SAP",
        "Scale AI",
        "Scribd",
        "Seagate",
        "Segment",
        "ServiceNow",
        "ShareChat",
        "Shell",
        "Shopee",
        "Shopify",
        "Siemens",
        "Siri",
        "Slack",
        "Snap",
        "Snowflake",
        "ソニー",
        "Sophos",
        "Soundhound",
        "SpaceX",
        "Splunk",
        "Spotify",
        "Square",
        "Squarespace",
        "Standard Chartered",
        "Starbucks",
        "Stripe",
        "Substack",
        "Sumologic",
        "Swiggy",
        "Symantec",
        "Synopsys",
        "Tableau",
        "Tata Consultancy Services",
        "Tencent",
        "Tesla",
        "The Trade Desk",
        "Thomson Reuters",
        "TikTok",
        "Tinder",
        "T-Mobile",
        "Toptal",
        "Toshiba",
        "Tradeshift",
        "Tripadvisor",
        "Truecaller",
        "Twilio",
        "Twitter",
        "Two Sigma",
        "Uber",
        "UBS",
        "Udaan",
        "Udemy",
        "UiPath",
        "Unacademy",
        "Unilever",
        "Unity",
        "UPS",
        "Urban Company",
        "Valve",
        "Verizon",
        "Veritas",
        "Vimeo",
        "Visa",
        "VMware",
        "Volvo",
        "Wayfair",
        "WeChat",
        "Wells Fargo",
        "WhatsApp",
        "Wipro",
        "Wish",
        "Works Applications",
        "Workday",
        "Yahoo",
        "Yandex",
        "Yelp",
        "YouTube",
        "Zalo",
        "Zappos",
        "Zepto",
        "Zillow",
        "Zomato",
        "Zoom",
        "Zscaler",
        "Zynga",
      ];

      const checkPromises = potentialCompanies
        .slice(0, 50)
        .map(async (company) => {
          try {
            const response = await fetch(`/data/${company}/5. All.csv`, {
              method: "HEAD",
            });
            if (response.ok) {
              availableCompaniesCache.add(company);
              return company;
            }
          } catch {
            // Company doesn't exist
          }
          return null;
        });

      const results = await Promise.all(checkPromises);
      const foundCompanies = results.filter(Boolean) as string[];
      setAvailableCompanies(foundCompanies);
    };

    discoverCompanies();
  }, []);

  const loadCompanyData = useCallback(
    async (company: string, timePeriod: string) => {
      const cacheKey = `${company}-${timePeriod}`;

      // Return cached data if available
      if (dataCache.has(cacheKey)) {
        return dataCache.get(cacheKey) || [];
      }

      setLoadingCompany(company);

      try {
        const timePeriodFiles = {
          "30days": "1. Thirty Days.csv",
          "3months": "2. Three Months.csv",
          "6months": "3. Six Months.csv",
          "6months+": "4. More Than Six Months.csv",
          all: "5. All.csv",
        };

        const filename =
          timePeriodFiles[timePeriod as keyof typeof timePeriodFiles];
        const response = await fetch(`/data/${company}/${filename}`);

        if (response.ok) {
          const csvText = await response.text();
          const questions = parseCSV(csvText, company, timePeriod);

          // Cache the result
          dataCache.set(cacheKey, questions);
          return questions;
        }
      } catch (error) {
        console.error(`Error loading ${company} data:`, error);
      } finally {
        setLoadingCompany("");
      }

      return [];
    },
    []
  );

  useEffect(() => {
    const loadData = async () => {
      if (!selectedCompany) return;

      setLoading(true);

      if (selectedCompany === "all") {
        const companiesToLoad = availableCompanies.slice(0, 10);
        const loadPromises = companiesToLoad.map((company) =>
          loadCompanyData(company, selectedTimePeriod)
        );
        const results = await Promise.all(loadPromises);

        const allQuestions = results.flat();
        const questionsMap = new Map<string, Question[]>();
        questionsMap.set(selectedTimePeriod, allQuestions);
        setQuestionsByTimePeriod(questionsMap);
      } else {
        const questions = await loadCompanyData(
          selectedCompany,
          selectedTimePeriod
        );
        const questionsMap = new Map<string, Question[]>();
        questionsMap.set(selectedTimePeriod, questions);
        setQuestionsByTimePeriod(questionsMap);
      }

      setLoading(false);
    };

    loadData();
  }, [
    selectedCompany,
    selectedTimePeriod,
    availableCompanies,
    loadCompanyData,
  ]);

  const parseCSV = (
    csvText: string,
    company: string,
    timePeriod: string
  ): Question[] => {
    const lines = csvText.trim().split("\n");
    if (lines.length <= 1) return [];

    return lines
      .slice(1)
      .map((line, index) => {
        const values = line.split(",");
        if (values.length < 5) return null;

        return {
          id: `${company}-${timePeriod}-${index}`,
          difficulty: (values[0]?.trim().toUpperCase() || "MEDIUM") as
            | "EASY"
            | "MEDIUM"
            | "HARD",
          title: values[1]?.trim() || "",
          frequency: Number.parseFloat(values[2]?.trim() || "0"),
          acceptance: Number.parseFloat(values[3]?.trim() || "0"),
          link: values[4]?.trim() || "",
          topics: values.slice(5).join(",").trim() || "",
          company: company,
          timePeriod: timePeriod,
        };
      })
      .filter((q): q is Question => q !== null && q.title && q.link);
  };

  const filteredQuestions = useMemo(() => {
    const questionsToFilter =
      questionsByTimePeriod.get(selectedTimePeriod) || [];

    return questionsToFilter
      .filter((question) => {
        const matchesSearch =
          question.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          question.topics.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCompany =
          selectedCompany === "all" || question.company === selectedCompany;
        const matchesDifficulty =
          selectedDifficulty === "all" ||
          question.difficulty.toLowerCase() === selectedDifficulty;

        return matchesSearch && matchesCompany && matchesDifficulty;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "frequency":
            return b.frequency - a.frequency;
          case "acceptance":
            return b.acceptance - a.acceptance;
          case "difficulty":
            const difficultyOrder = { EASY: 1, MEDIUM: 2, HARD: 3 };
            return (
              difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]
            );
          case "title":
            return a.title.localeCompare(b.title);
          default:
            return 0;
        }
      });
  }, [
    questionsByTimePeriod,
    searchQuery,
    selectedCompany,
    selectedTimePeriod,
    selectedDifficulty,
    sortBy,
  ]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">
            {loadingCompany
              ? `Loading ${loadingCompany} questions...`
              : "Loading questions..."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Code className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-balance">
                  LeetCode Browser
                </h1>
                <p className="text-sm text-muted-foreground">
                  Master coding interviews with company-specific questions
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="w-3 h-3" />
                {filteredQuestions.length} Questions
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Company
                  </label>
                  <CompanySelector
                    selectedCompany={selectedCompany}
                    onCompanyChange={setSelectedCompany}
                    availableCompanies={availableCompanies}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Time Period
                  </label>
                  <Select
                    value={selectedTimePeriod}
                    onValueChange={setSelectedTimePeriod}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Time</SelectItem>
                      <SelectItem value="30days">30 Days</SelectItem>
                      <SelectItem value="3months">3 Months</SelectItem>
                      <SelectItem value="6months">6 Months</SelectItem>
                      <SelectItem value="6months+">6+ Months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Difficulty
                  </label>
                  <Select
                    value={selectedDifficulty}
                    onValueChange={setSelectedDifficulty}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Sort By
                  </label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="frequency">Frequency</SelectItem>
                      <SelectItem value="acceptance">
                        Acceptance Rate
                      </SelectItem>
                      <SelectItem value="difficulty">Difficulty</SelectItem>
                      <SelectItem value="title">Title</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search questions by title or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <StatsOverview questions={filteredQuestions} />

            <div className="space-y-4">
              {filteredQuestions.length === 0 ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Code className="w-12 h-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">
                      No questions found
                    </h3>
                    <p className="text-muted-foreground text-center">
                      {availableCompanies.length === 0
                        ? "Upload your CSV files to the /public/data folder to get started."
                        : "Try adjusting your filters or search query to find questions."}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredQuestions.map((question) => (
                  <QuestionCard key={question.id} question={question} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t bg-card/50 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p className="text-sm">
              Upload your CSV files to /public/data/[CompanyName]/ to get
              started with company-specific LeetCode questions.
            </p>
            <p className="text-xs mt-2">
              Built for coding interview preparation • Data from your CSV files
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
