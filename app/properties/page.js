import properties from "@/properties.json";
import PropertyCard from "@/components/Propertycard";

const Properties = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:p-5  gap-6">
      {properties.length === 0 ? (
        <p>No properties Found</p>
      ) : (
        properties.map((prop) => (
          <PropertyCard key={prop._id} property={prop} />
        ))
      )}
    </div>
  );
};

export default Properties;
