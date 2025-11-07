"use client";

import { useEffect, useState } from "react";
import DataTable from "./DataTable";

export default function DataDashboard() {
  const [activeTab, setActiveTab] = useState<"demographics" | "vitals">("demographics");
  const [demographics, setDemographics] = useState<demographicType[]>([]);
  const [vitals, setVitals] = useState<vitalType[]>([]);
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const res = await fetch("https://backend-api-for-mindray-data.vercel.app/data", { cache: "no-store" });
        const data: Vitals_Demographic_DataType = await res.json();
        if (!isMounted) return;

        // Only set demographics once
        if (demographics.length === 0) setDemographics([data.demographic]);

        // Always update vitals
        setVitals([data.vital]);
      } catch (err) {
        console.error("Error loading data:", err);
      }
    };

    loadData();
    const interval = setInterval(loadData, 1000); // poll every 1s
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Patient Data Dashboard</h1>

        {/* Tabs */}
        <div className="flex gap-3 mb-6">
          {["demographics", "vitals"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as "demographics" | "vitals")}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === tab
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
              }`}
            >
              {tab === "demographics" ? "Demographic Data" : "Vitals Data"}
            </button>
          ))}
        </div>

        {/* Demographics Table */}
        {activeTab === "demographics" && <DataTable data={demographics} title="Demographics" />}

        {/* Vitals Table */}
        {activeTab === "vitals" && <DataTable data={vitals} title="Vitals" />}
      </div>
    </div>
  );
}
