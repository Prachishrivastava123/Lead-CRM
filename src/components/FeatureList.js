
const features = [
  { icon: "🚀", text: "Acquired 700M+ Contacts" },
  { icon: "🖱️", text: "One click push to CRM" },
  { icon: "🗂️", text: "Custom Field Mapping" },
  { icon: "💧", text: "Advanced Waterfall Enrichment" }
];

const FeatureList = () => {
  return (
    <div className="row justify-content-between g-4">
      {features.map((feature, index) => (
        <div key={index} className="col-6 col-md-3">
          {feature.icon} {feature.text}
        </div>
      ))}
    </div>
  );
};

export default FeatureList;
