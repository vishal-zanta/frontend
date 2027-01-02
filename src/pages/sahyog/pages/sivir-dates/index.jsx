import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SIVIR_DATES_DATA } from "./sivir-dates-data";

const SivirDates = () => {
  const { lang: rawLang, isHindi, t } = useLanguage();
  const lang = isHindi || rawLang === "hi" ? "hi" : "en";
  const [search, setSearch] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("ALL");
  const [selectedDate, setSelectedDate] = useState("ALL");

  const districtHindiMap = useMemo(() => {
    const map = new Map();
    SIVIR_DATES_DATA.forEach((row) => {
      if (!map.has(row.distic)) {
        map.set(row.distic, row.disticHindi);
      }
    });
    return map;
  }, []);

  const districts = useMemo(
    () => Array.from(new Set(SIVIR_DATES_DATA.map((row) => row.distic))).sort(),
    [],
  );

  const dates = useMemo(
    () => Array.from(new Set(SIVIR_DATES_DATA.map((row) => row.shivirDate))),
    [],
  );

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SIVIR_DATES_DATA.filter((row) => {
      if (selectedDistrict !== "ALL" && row.distic !== selectedDistrict) {
        return false;
      }
      if (selectedDate !== "ALL" && row.shivirDate !== selectedDate) {
        return false;
      }
      if (!q) return true;
      return (
        String(row.a).includes(q) ||
        row.distic.toLowerCase().includes(q) ||
        row.disticHindi.toLowerCase().includes(q) ||
        row.ber.toLowerCase().includes(q) ||
        row.berHindi.toLowerCase().includes(q) ||
        row.panchayat.toLowerCase().includes(q) ||
        row.panchayatHindi.toLowerCase().includes(q) ||
        row.shivirDate.toLowerCase().includes(q) ||
        row.chairpersonName.toLowerCase().includes(q) ||
        row.chairpersonNameHindi.toLowerCase().includes(q) ||
        row.chairpersonDesignation.toLowerCase().includes(q) ||
        row.chairpersonDesignationHindi.toLowerCase().includes(q) ||
        row.chairpersonMobile.includes(q) ||
        row.policeOfficerName.toLowerCase().includes(q) ||
        row.policeOfficerNameHindi.toLowerCase().includes(q) ||
        row.policeOfficerDesignation.toLowerCase().includes(q) ||
        row.policeOfficerDesignationHindi.toLowerCase().includes(q) ||
        row.policeOfficerMobile.includes(q)
      );
    });
  }, [search, selectedDistrict, selectedDate]);

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedDistrict !== "ALL" ||
    selectedDate !== "ALL";

  const resetFilters = () => {
    setSearch("");
    setSelectedDistrict("ALL");
    setSelectedDate("ALL");
  };

  return (
    <div
      className="w-full light-only min-h-screen"
      style={{
        background:
          "linear-gradient(150deg, #f8f1e4, #edf2f4 52%, #edf3ec)",
        color: "#14344c",
      }}
    >
      {/* Page Hero Header */}
      <section className="bg-gradient-to-r from-[#113859] to-[#255784] text-white py-8 sm:py-10 px-4 sm:px-8 shadow-inner">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            {lang === "hi" ? "शिविर तिथियां" : "Sivir Dates"}
          </h1>
          <p className="text-xs sm:text-sm text-white/85 mt-2 mx-auto font-normal text-center w-full">
            {lang === "hi"
              ? "जिला, प्रखंड एवं पंचायतवार शिविर तिथियां, अध्यक्ष एवं पुलिस अधिकारी विवरण"
              : "District, Block, and Panchayat-wise Shivir Dates with Chairperson & Police Officer details"}
          </p>
        </div>
      </section>

      {/* Main Table Section */}
      <section className="py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Controls */}
          <div className="bg-white rounded-xl border border-[#d8dedf] p-4 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#647684] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  lang === "hi"
                    ? "जिला, पंचायत, अधिकारी या मोबाइल खोजें..."
                    : "Search district, panchayat, officer or mobile..."
                }
                className="w-full h-9 pl-9 pr-3 text-xs sm:text-sm rounded-lg border border-[#d8dedf] bg-white text-[#14344c] placeholder:text-[#647684] focus:outline-none focus:ring-2 focus:ring-[#113859]/20 focus:border-[#113859]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                aria-label={lang === "hi" ? "जिला चुनें" : "Filter by District"}
                className="h-9 px-3 text-xs sm:text-sm rounded-lg border border-[#d8dedf] bg-white text-[#14344c] focus:outline-none focus:ring-2 focus:ring-[#113859]/20 focus:border-[#113859]"
              >
                <option value="ALL">
                  {lang === "hi" ? "सभी जिले" : "All Districts"}
                </option>
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {t(d, districtHindiMap.get(d) || d)}
                  </option>
                ))}
              </select>

              <select
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                aria-label={lang === "hi" ? "तिथि चुनें" : "Filter by Shivir Date"}
                className="h-9 px-3 text-xs sm:text-sm rounded-lg border border-[#d8dedf] bg-white text-[#14344c] focus:outline-none focus:ring-2 focus:ring-[#113859]/20 focus:border-[#113859]"
              >
                <option value="ALL">
                  {lang === "hi" ? "सभी तिथियां" : "All Dates"}
                </option>
                {dates.map((dt) => (
                  <option key={dt} value={dt}>
                    {dt}
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="h-9 px-3 inline-flex items-center gap-1 text-xs font-semibold rounded-lg border border-[#d8dedf] bg-[#faf7ee] hover:bg-[#f8f1e4] text-[#113859] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{lang === "hi" ? "रीसेट" : "Reset"}</span>
                </button>
              )}

              <span className="text-xs font-semibold text-[#113859] bg-[#faf7ee] border border-[#d8dedf] px-3 py-1.5 rounded-lg">
                {lang === "hi"
                  ? `कुल प्रविष्टियां: ${filteredRows.length}`
                  : `Showing ${filteredRows.length} of ${SIVIR_DATES_DATA.length}`}
              </span>
            </div>
          </div>

          {/* Excel-exact Data Table */}
          <div className="bg-white rounded-xl border border-[#d8dedf] shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-[#14344c] divide-y divide-[#d8dedf]">
                <thead className="divide-y divide-[#d8dedf]">
                  <tr className="bg-[#faf7ee] text-[#113859] font-bold text-center divide-x divide-[#d8dedf]">
                    <th rowSpan={2} className="px-2.5 py-2 whitespace-nowrap">
                      {t("A", "क्र.")}
                    </th>
                    <th rowSpan={2} className="px-2.5 py-2 whitespace-nowrap">
                      {t("DISTRICT", "जिला")}
                    </th>
                    <th rowSpan={2} className="px-2.5 py-2 whitespace-nowrap">
                      {t("BER", "प्रखंड")}
                    </th>
                    <th rowSpan={2} className="px-2.5 py-2 whitespace-nowrap">
                      {t("Panchayat", "पंचायत")}
                    </th>
                    <th rowSpan={2} className="px-2.5 py-2 whitespace-nowrap">
                      {t("Shivir Date", "शिविर तिथि")}
                    </th>
                    <th colSpan={3} className="px-2.5 py-1.5 whitespace-nowrap">
                      {t("Chairperson", "अध्यक्ष")}
                    </th>
                    <th colSpan={3} className="px-2.5 py-1.5 whitespace-nowrap">
                      {t("Police Officer", "पुलिस अधिकारी")}
                    </th>
                  </tr>
                  <tr className="bg-[#faf7ee] text-[#113859] font-bold text-center divide-x divide-[#d8dedf]">
                    <th className="px-2.5 py-1.5 whitespace-nowrap">
                      {t("Name", "नाम")}
                    </th>
                    <th className="px-2.5 py-1.5 whitespace-nowrap">
                      {t("Designation", "पदनाम")}
                    </th>
                    <th className="px-2.5 py-1.5 whitespace-nowrap">
                      {t("Mobile", "मोबाइल")}
                    </th>
                    <th className="px-2.5 py-1.5 whitespace-nowrap">
                      {t("Name", "नाम")}
                    </th>
                    <th className="px-2.5 py-1.5 whitespace-nowrap">
                      {t("Designation", "पदनाम")}
                    </th>
                    <th className="px-2.5 py-1.5 whitespace-nowrap">
                      {t("Mobile", "मोबाइल")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d8dedf]">
                  {filteredRows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={11}
                        className="px-4 py-8 text-center text-[#647684] text-sm"
                      >
                        {lang === "hi"
                          ? "कोई डेटा नहीं मिला"
                          : "No matching records found"}
                      </td>
                    </tr>
                  ) : (
                    filteredRows.map((row, idx) => (
                      <tr
                        key={`${row.a}-${idx}`}
                        className="bg-white hover:bg-[#faf7ee] transition-colors divide-x divide-[#d8dedf]"
                      >
                        <td className="px-2.5 py-1.5 whitespace-nowrap font-mono">
                          {row.a}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">
                          {t(row.distic, row.disticHindi)}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">
                          {t(row.ber, row.berHindi)}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">
                          {t(row.panchayat, row.panchayatHindi)}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap font-mono">
                          {row.shivirDate}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">
                          {t(row.chairpersonName, row.chairpersonNameHindi)}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">
                          {t(
                            row.chairpersonDesignation,
                            row.chairpersonDesignationHindi,
                          )}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap font-mono">
                          {row.chairpersonMobile}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">
                          {t(row.policeOfficerName, row.policeOfficerNameHindi)}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap">
                          {t(
                            row.policeOfficerDesignation,
                            row.policeOfficerDesignationHindi,
                          )}
                        </td>
                        <td className="px-2.5 py-1.5 whitespace-nowrap font-mono">
                          {row.policeOfficerMobile}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SivirDates;
