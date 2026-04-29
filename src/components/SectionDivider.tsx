import divider from "@/assets/wildflower-vine.png";

const SectionDivider = () => (
  <div className="flex justify-center py-6">
    <img src={divider} alt="" className="w-72 md:w-96 opacity-80" loading="lazy" width={1536} height={512} />
  </div>
);

export default SectionDivider;
