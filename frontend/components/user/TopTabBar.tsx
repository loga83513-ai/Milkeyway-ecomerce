"use client";

interface Props {
  tabs: string[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function TopTabBar({
  tabs,
  activeTab,
  setActiveTab,
}: Props) {
  return (
    <div className="sticky top-0 z-50 bg-white flex gap-6 border-b mb-6 px-2">

      {tabs?.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`pb-2 ${
            activeTab === tab
              ? "border-b-2 border-[#9f2089] text-[#9f2089] font-semibold"
              : "text-gray-500"
          }`}
        >
          {tab}
        </button>
      ))}

    </div>
  );
}