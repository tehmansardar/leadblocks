import { useState } from "react";
import { FiPlus, FiX } from "react-icons/fi";
import axios from "axios";
import toast from "react-hot-toast";

const AddNewMember = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company_name: "",
    email: "",
    status: "",
  });

  const API_URL = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.email ||
      !formData.company_name ||
      !formData.status
    ) {
      toast.error("Please fill all fields");
      return;
    }
    try {
      const res = await axios.post(`${API_URL}/leads`, formData);
      console.log(res);
      toast.success("Lead added successfully!");
      setFormData({ name: "", email: "", company_name: "", status: "" });
      setIsOpen(false);
      window.dispatchEvent(new Event("refreshLeads"));
    } catch (error: any) {
      toast.error("Failed to add lead");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div>
        <div className="p-6">
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center px-4 py-2 bg-[#18306e] text-white hover:bg-[#18306e] transition rounded cursor-pointer text-lg"
          >
            <FiPlus className="w-5 h-5 mr-2" />
            New Lead
          </button>

          {/* Modal */}
          {isOpen && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
              onClick={() => setIsOpen(false)} // click outside closes modal
            >
              <div
                className="bg-white rounded-lg shadow-lg w-11/12 max-w-md p-6 relative"
                onClick={(e) => e.stopPropagation()} // prevent modal close on inner click
              >
                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
                >
                  <FiX className="w-5 h-5 text-[#18306e]" />
                </button>

                {/* Modal Title */}
                <h2 className="text-xl font-semibold mb-4 text-[#18306e]">
                  Add New Lead
                </h2>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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

                  {/* Submit Button */}
                  <div className="gap-6 flex justify-between">
                    <button
                      type="submit"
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
      </div>
    </>
  );
};

export default AddNewMember;
