import AddNewMember from "../Molecules/AddNewMember";

const CrudFilter = ({ status, onStatusChange }: any) => {
  return (
    <div>
      <div className="flex justify-between">
        <div className="p-3">
          <form className="max-w-xs">
            <label className="text-[#18306e] text-2xl font-bold">Leads</label>

            <select
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="block w-35 px-3 mt-2 py-2.5 border border-[#18306e] text-[#18306e] rounded focus:outline-none focus:border-[#18306e]"
            >
              <option value="status">Status</option>
              <option value="active">Active</option>
              <option value="inActive">InActive</option>
            </select>
          </form>
        </div>
        <div className="p-3">
          <AddNewMember />
        </div>
      </div>
    </div>
  );
};

export default CrudFilter;
