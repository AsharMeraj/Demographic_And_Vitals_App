"use client";

import { useEffect, useState } from "react";
import Papa from "papaparse";
import DataTable from "./DataTable";
import Image from "next/image";
import Logo from "/public/Logo.png";

type DemographicRow = Record<string, string | number> & { _uniqueKey?: string };
type VitalRow = Record<string, string | number>;

export default function DataDashboard() {
  const [activeTab, setActiveTab] = useState<"demographics" | "vitals">("demographics");
  const [demographics, setDemographics] = useState<DemographicRow[]>([]);
  const [vitals, setVitals] = useState<VitalRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [selectedDemographic, setSelectedDemographic] = useState<DemographicRow | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Only show loader for the first load
        setLoading((prev) => prev && true);

        // --- Load demographic CSV ---
        const csvRes = await fetch("/api/demographic", { cache: "no-store" });
        const csvDemographicText = await csvRes.text();

        const csvDemographicParsed = Papa.parse(csvDemographicText, {
          header: true,
          skipEmptyLines: true,
        });

        const normalizedDemo = normalizeKeys(
          csvDemographicParsed.data as DemographicRow[]
        ).map((row, index) => ({
          ...row,
          _uniqueKey: `${row.Id || row["Phone"] || "row"}-${index}`,
        }));

        const lastDemographic = normalizedDemo
          .filter((r) => Object.values(r).some((v) => v !== ""))
          ?.at(-1);

        setDemographics((prev) => {
          const newData = lastDemographic ? [lastDemographic] : [];
          return JSON.stringify(prev) === JSON.stringify(newData) ? prev : newData;
        });

        // --- Load vitals CSV ---
        const vitalsRes = await fetch("/api/vitals", { cache: "no-store" });
        const csvText = await vitalsRes.text();

        const csvParsed = Papa.parse(csvText, {
          header: false,
          skipEmptyLines: true,
        });

        const columnMap = {
          0: "TimeStamp",
          1: "Diastolic",
          3: "Systolic",
          11: "Respiratory Rate",
          12: "Temperature",
          16: "SPo2",
          17: "Pulse Rate",
          18: "Perfusion Index",
        };

        const vitalsData: Record<string, string | number>[] = (
          csvParsed.data as string[][]
        )
          .map((row) => {
            const record: Record<string, string | number> = {};
            Object.entries(columnMap).forEach(([colIndex, header]) => {
              record[header] = row[Number(colIndex)] ?? "";
            });
            return record;
          })
          .filter((row) => {
            const numericFields = [
              "Diastolic",
              "Systolic",
              "Respiratory Rate",
              "Temperature",
              "SPo2",
              "Pulse Rate",
              "Perfusion Index",
            ];
            return numericFields.some(
              (f) => !isNaN(Number(row[f])) && row[f] !== ""
            );
          });

        const lastVitals = vitalsData?.at(-1);

        setVitals((prev) => {
          const newData = lastVitals ? [lastVitals] : [];
          return JSON.stringify(prev) === JSON.stringify(newData) ? prev : newData;
        });
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        // Mark as loaded after first attempt (no flicker next intervals)
        setLoading(false);
      }
    };

    loadData();
    const interval = setInterval(loadData, 10000); // every 10s
    return () => clearInterval(interval);
  }, []);



  const normalizeKeys = (arr: any[]) =>
    arr.map((obj) => {
      const newObj: any = {};
      for (const key in obj) {
        newObj[key.trim()] = obj[key];
      }
      newObj.Id =
        obj.Id ?? obj.ID ?? obj.id ?? obj["Patient ID"] ?? obj["patient_id"] ?? "";
      return newObj;
    });

  const handleRowClick = (row: DemographicRow) => {
    if (selectedKey === row._uniqueKey) {
      setSelectedKey(null);
      setSelectedDemographic(null);
    } else {
      setSelectedKey(row._uniqueKey ?? null);
      setSelectedDemographic(row);
    }
  };

  // Later, when you have phone column common in both, match by phone instead of Id
  const selectedVitals = selectedDemographic
    ? vitals.filter(
      (v) => String(v.Id ?? "").trim() === String(selectedDemographic.Id ?? "").trim()
    )
    : [];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-300 mx-auto">
        <Image alt="Logo" src={Logo} className="w-40" />
        <h1 className="text-2xl font-bold text-gray-800 mb-6 mt-6">
          Patient Data Dashboard
        </h1>

        <div className="flex gap-3 mb-6">
          {["demographics", "vitals"].map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab as "demographics" | "vitals");
                setSelectedDemographic(null);
                setSelectedKey(null);
              }}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${activeTab === tab
                ? "bg-blue-600 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                }`}
            >
              {tab === "demographics" ? "Demographic Data" : "Vitals Data"}
            </button>
          ))}
        </div>

        {activeTab === "demographics" && (
          <div className="bg-white shadow-md rounded-xl border border-gray-200 mb-6 overflow-x-auto">
            <DataTable
              data={demographics.map(({ _uniqueKey, ...rest }) => rest)}
              loading={loading}
              title="Demographic"
              onRowClick={handleRowClick}
              selectedRowId={selectedKey}
            />
          </div>
        )}

        {activeTab === "demographics" && selectedDemographic && (
          <div className="bg-white shadow-md rounded-xl border border-gray-200 p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Vitals for Patient ID:{" "}
              <span className="text-blue-600 font-bold">
                {selectedDemographic.Id}
              </span>
            </h2>
            {selectedVitals.length > 0 ? (
              <DataTable data={selectedVitals} loading={false} title="Vitals" />
            ) : (
              <div className="text-gray-500 italic text-sm">
                No vitals data found for this patient.
              </div>
            )}
          </div>
        )}

        {activeTab === "vitals" && (
          <div className="bg-white shadow-md rounded-xl border border-gray-200 mb-6 overflow-x-auto">
            <DataTable data={vitals} loading={loading} title="Vitals" />
          </div>
        )}
      </div>
    </div>
  );
}
