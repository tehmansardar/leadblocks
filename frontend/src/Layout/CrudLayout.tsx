import { Toaster } from "react-hot-toast";
import CrudFilter from "../component/Organisms/CrudFilter";
import CrudTable from "../component/Organisms/CrudTable";
import { useState } from "react";

const CrudLayout = () => {
  const [statusFilter, setStatusFilter] = useState("");
  return (
    <div>
      <Toaster position="top-right" />
      <div>
        <p className="text-2xl px-6 pt-4 text-white">
          Mini Dashboard met API-Koppeling
        </p>
      </div>
      <div className="bg-white mt-4 mx-6">
        <CrudFilter
          status={statusFilter}
          onStatusChange={(value: string) => setStatusFilter(value)}
        />
        <CrudTable statusFilter={statusFilter} />
      </div>
    </div>
  );
};

export default CrudLayout;
