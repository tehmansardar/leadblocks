import { useEffect, useRef, useState } from "react";
import axios from "axios";
import CrudTables from "../Molecules/CrudTables";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import toast from "react-hot-toast";

const CrudTable = ({ statusFilter }: any) => {
  const cancelRef = useRef<HTMLButtonElement>(null);

  const [productToDelete, setProductToDelete] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company_name: "",
    email: "",
    status: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const [selectedLeadId, setSelectedLeadId] = useState<number | null>(null);

  const API_URL = import.meta.env.VITE_API_URL;

  const openEditModal = async (leadId: number) => {
    setSelectedLeadId(leadId);
    try {
      const res = await axios.get(`${API_URL}/leads/${leadId}`);
      console.log("Single lead data:", res.data.lead);

      setFormData({
        name: res.data.lead.name,
        company_name: res.data.lead.company_name,
        email: res.data.lead.email,
        status: res.data.lead.status,
      });

      setIsEditOpen(true); // open modal
    } catch (error) {
      console.error("Error fetching lead:", error);
    }
  };

  useEffect(() => {
    axios
      .get(`${API_URL}/leads`)
      .then((res) => {
        console.log("Response data:", res.data);
        // Use the 'leads' array from the response
        setData(res.data.leads || []);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error:", err);
        setLoading(false);
      });
  }, []);

  const fetchLeads = () => {
    axios
      .get(`${API_URL}/leads`)
      .then((res) => {
        setData(res.data.leads || []);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchLeads(); // Page load par 1 dafa
  }, []);

  useEffect(() => {
    const handleRefresh = () => {
      setTimeout(() => {
        fetchLeads(); // 2 second delay ke baad GET call
      }, 2000);
    };

    window.addEventListener("refreshLeads", handleRefresh);

    return () => {
      window.removeEventListener("refreshLeads", handleRefresh);
    };
  }, []);

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // ← Prevent browser navigation

    if (!selectedLeadId) return;

    try {
      const res = await axios.put(
        `${API_URL}/leads/${selectedLeadId}`,
        formData
      );
      console.log("Updated lead:", res.data);

      setData((prev) =>
        prev.map((item) =>
          item.id === selectedLeadId ? { ...item, ...formData } : item
        )
      );
      toast.success("Lead updated successfully!");
      setIsEditOpen(false);
    } catch (error) {
      console.error("Error updating lead:", error);
      toast.error("Failed to update lead");
    }
  };

  const confirmDelete = (product_id: any) => {
    setProductToDelete(product_id);
    setIsOpen(true);
  };

  // Delete handler
  const handleDelete = async (product_id: any) => {
    try {
      const res = await axios.delete(`${API_URL}/leads/${product_id}`);
      console.log(res);
      setIsOpen(false);
      setData((prev) => prev.filter((item) => item.id !== product_id));

      toast.success("Lead deleted successfully!");
    } catch (error: any) {
      console.error(error);
      toast.error("Error deleting lead");
    }
  };

  const columns = [
    {
      header: <p className="text-lg">Name</p>,
      accessorKey: "name",
      cell: (info: any) => (
        <div className="flex items-center space-x-2 group">
          <span className="text-base">{info.row.original.name}</span>
        </div>
      ),
    },
    {
      header: <p className="text-lg">Company Name</p>,
      accessorKey: "Comapany Name",
      cell: (info: any) => (
        <div className="flex items-center space-x-2 group">
          <span className="text-base">{info.row.original.company_name}</span>
        </div>
      ),
    },
    {
      header: <p className="text-lg">Email</p>,
      accessorKey: "Email",
      cell: (info: any) => (
        <div className="flex items-center space-x-2 group">
          <span className="text-base">{info.row.original.email}</span>
        </div>
      ),
    },
    {
      header: <p className="text-lg">Status</p>,
      accessorKey: "status",

      cell: (info: any) => {
        const status = info.row.original.status;
        return (
          <span className="px-2 py-1 rounded-full text-sm font-semibold bg-[#d5e2f2] text-black">
            {status}
          </span>
        );
      },
    },
    {
      header: <p className="text-lg">Action</p>,
      accessorKey: "existAt",
      cell: (info: any) => (
        <div className="flex space-x-2">
          <button
            onClick={() => {
              openEditModal(info.row.original.id);
              setIsEditOpen(true);
            }}
            className="p-2 bg-[#18306e] text-white rounded hover:[#18306e] cursor-pointer"
            title="Edit"
          >
            <FiEdit size={18} />
          </button>

          <button
            onClick={() => confirmDelete(info.row.original.id)}
            className="p-2 bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer"
            title="Delete"
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      ),
    },
  ];

  //   filter
  const filteredData = data.filter((lead: any) =>
    statusFilter
      ? lead.status.toLowerCase() === statusFilter.toLowerCase()
      : true
  );

  return (
    <div className="relative">
      {/* Loading Spinner */}
      {loading ? (
        <div className="fixed inset-0 flex items-center justify-center">
          <div className="w-[70px] h-[70px] border-8 border-[#18306e] border-[#18306e] rounded-full animate-spin"></div>
        </div>
      ) : data.length > 0 ? (
        <CrudTables columns={columns} data={filteredData} />
      ) : (
        <div className="flex items-center justify-center h-[63vh] text-center text-gray-600">
          <p className="text-[16px] font-normal">No Leads Available</p>
        </div>
      )}

      {/* Delete  */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/30">
          <div className="mt-10 w-full max-w-md bg-white rounded-md shadow-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-700">Delete Lead</h2>
            </div>
            <div className="px-6 py-4 text-gray-700 text-base">
              Are you sure you want to delete this Lead?
            </div>
            <div className="px-6 py-4 flex justify-end gap-3">
              <button
                ref={cancelRef}
                onClick={() => setIsOpen(false)}
                className="px-8 py-2 bg-[#18306e] text-white font-semibold rounded  cursor-pointer"
              >
                No
              </button>
              <button
                onClick={() => handleDelete(productToDelete)}
                className="px-8 py-2 bg-[#18306e] text-white font-semibold rounded cursor-pointer"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit */}
      {isEditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
          <div className="bg-white rounded shadow-lg p-6 w-full max-w-md">
            <h2 className="text-lg font-bold mb-4">Edit Lead</h2>

            <form className="space-y-4" onSubmit={handleEditSubmit}>
              {/* Name */}
              <div className="flex flex-col">
                <label
                  htmlFor="name"
                  className="mb-1 font-medium text-gray-700"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter Name"
                  className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#18306e]"
                  required
                />
              </div>

              {/* Company */}
              <div className="flex flex-col">
                <label
                  htmlFor="company"
                  className="mb-1 font-medium text-gray-700"
                >
                  Company Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                  placeholder="Enter Company Name"
                  className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#18306e]"
                  required
                />
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <label
                  htmlFor="email"
                  className="mb-1 font-medium text-gray-700"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter Email"
                  className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#18306e]"
                  required
                />
              </div>

              {/* Status */}
              <div className="flex flex-col">
                <label
                  htmlFor="status"
                  className="mb-1 font-medium text-gray-700"
                >
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#18306e]"
                >
                  <option selected>Select Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div className="gap-6 flex justify-between">
                <button
                  type="submit"
                  //   onClick={handleEdit}
                  className="w-full px-4 py-2 bg-[#18306e] text-white rounded hover:bg-[#274680] transition"
                >
                  Save Lead
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full px-4 py-2 bg-[#18306e] text-white rounded hover:bg-[#274680] transition"
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CrudTable;
