import divider from "@/assets/botanical-divider.png";

const SectionDivider = () => (
  <div className="flex justify-center py-[2px]">
    <img src={divider} alt="" className="w-48 opacity-60" loading="lazy" width={800} height={512} />
  </div>
);

export default SectionDivider;
