import React, { useState } from 'react';
import { MdModeEditOutline } from 'react-icons/md';
import { AiOutlineEye } from 'react-icons/ai';
import AdminEditProduct from './AdminEditProduct';

const formatDateTime = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'Invalid Date';

  const options = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };

  return date.toLocaleString('en-IN', options).replace(',', '');
};

const AdminProductCard = ({ data, fetchdata, serialNumber }) => {
  const [editProduct, setEditProduct] = useState(false);
  const [viewProduct, setViewProduct] = useState(false);

  return (
    <div className="bg-white shadow-md rounded-md overflow-x-auto mb-4">
      <table className="min-w-full text-left text-sm border border-gray-200">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="py-3 px-4 border">Sr.</th>
            <th className="py-3 px-4 border">Name</th>
            <th className="py-3 px-4 border">Purpose</th>
            <th className="py-3 px-4 border">Gender</th>
            <th className="py-3 px-4 border">Created By</th>
            <th className="py-3 px-4 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-gray-50">
            <td className="py-3 px-4 border">{serialNumber}</td>
            <td className="py-3 px-4 border">{data?.productName || 'N/A'}</td>
            <td className="py-3 px-4 border">{data?.category || 'N/A'}</td>
            <td className="py-3 px-4 border">{data?.brandName || 'N/A'}</td>
            <td className="py-3 px-4 border">
              {data?.productName || 'N/A'} created on {formatDateTime(data?.createdAt)}
            </td>
            <td className="py-3 px-4 border">
              <div className="flex gap-2">
                <button
                  onClick={() => setViewProduct(true)}
                  className="p-2 bg-blue-100 hover:bg-blue-600 text-blue-800 hover:text-white rounded-full"
                >
                  <AiOutlineEye />
                </button>
                <button
                  onClick={() => setEditProduct(true)}
                  className="p-2 bg-green-100 hover:bg-green-600 text-green-800 hover:text-white rounded-full"
                >
                  <MdModeEditOutline />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Edit Product Modal */}
      {editProduct && (
        <AdminEditProduct
          productData={data}
          onClose={() => setEditProduct(false)}
          fetchdata={fetchdata}
        />
      )}

      {/* View Product Modal */}
      {viewProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">Product Details</h2>
            <div className="space-y-2 text-sm">
              <p><strong>Name:</strong> {data?.productName || 'N/A'}</p>
              <p><strong>Gender:</strong> {data?.brandName || 'N/A'}</p>
              <p><strong>Mobile No:</strong> {data?.price || 'N/A'}</p>
              <p><strong>Address:</strong> {data?.brandName2 || 'N/A'}</p>
              <p><strong>Purpose:</strong> {data?.category || 'N/A'}</p>
              {/* <p><strong>Booking Date:</strong> {formatDateTime(data?.date)}</p> */}
              <p><strong>Other:</strong> {data?.sellingPrice || 'N/A'}</p>
              <p><strong>Created By:</strong> {data?.productName} created on {formatDateTime(data?.createdAt)}</p>
            </div>
            <button
              className="mt-6 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded"
              onClick={() => setViewProduct(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProductCard;
