import React, { useState, useEffect } from "react";
import { CgClose } from "react-icons/cg";
import productCategory from "../helpers/productCategory";
import productCategory2 from "../helpers/productCategory2";
import { useSelector } from "react-redux";
import { useUser } from "@clerk/clerk-react";
import { toast } from "react-toastify";
import SummaryApi from "../common";

const UploadProduct = ({ onClose, fetchData }) => {
  const reduxUser = useSelector((state) => state?.user?.user);
  const { user: clerkUser, isLoaded } = useUser();

  const [data, setData] = useState({
    productName: "",
    brandName: "",
    brandName2: "",
    date: "",
    category: "",
    productImage: [],
    description: "", // Will be auto-filled
    price: "",
    sellingPrice: "",
  });

  // Set description once Clerk or Redux user is loaded
  useEffect(() => {
  const name =
    reduxUser?.name ||
    clerkUser?.fullName ||
    clerkUser?.emailAddresses?.[0]?.emailAddress ||
    reduxUser?.email ||
    "";

  if (name) {
    setData((prevData) => ({
      ...prevData,
      description: name,
    }));
  }
}, [reduxUser, clerkUser, isLoaded]);


  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch(SummaryApi.uploadProduct.url, {
      method: SummaryApi.uploadProduct.method,
      credentials: "include",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const responseData = await response.json();

    if (responseData.success) {
      toast.success(responseData?.message);
      onClose();
      fetchData();
    } else if (responseData.error) {
      toast.error(responseData?.message);
    }
  };

  return (
    <div className="fixed w-full h-full bg-slate-200 bg-opacity-35 top-0 left-0 right-0 bottom-0 flex justify-center items-center">
      <div className="bg-white p-4 rounded w-full max-w-2xl h-full max-h-[80%] overflow-hidden">
        <div className="flex justify-between items-center pb-3">
          <h2 className="font-bold text-lg">Upload Entry</h2>
          <div
            className="w-fit ml-auto text-2xl hover:text-red-600 cursor-pointer"
            onClick={onClose}
          >
            <CgClose />
          </div>
        </div>

        <form
          className="grid p-4 gap-2 overflow-y-scroll h-full pb-5"
          onSubmit={handleSubmit}
        >
          <label htmlFor="productName">Name :</label>
          <input
            type="text"
            id="productName"
            placeholder="enter name"
            name="productName"
            value={data.productName}
            onChange={handleOnChange}
            className="p-2 bg-slate-100 border rounded"
            required
          />

          <label htmlFor="brandName" className="mt-3">Gender :</label>
          <select
            required
            value={data.brandName}
            name="brandName"
            onChange={handleOnChange}
            className="p-2 bg-slate-100 border rounded"
          >
            <option value="">Select Gender</option>
            {productCategory2.map((el, index) => (
              <option value={el.value} key={el.value + index}>
                {el.label}
              </option>
            ))}
          </select>

          <label htmlFor="price" className="mt-3">Mobile No :</label>
          <input
            type="number"
            id="price"
            placeholder="enter mobile no."
            value={data.price}
            name="price"
            onChange={handleOnChange}
            className="p-2 bg-slate-100 border rounded"
            required
          />

          <label htmlFor="brandName2" className="mt-3">Address :</label>
          <textarea
            className="h-28 bg-slate-100 border resize-none p-1"
            placeholder="enter entry address"
            rows={3}
            name="brandName2"
            value={data.brandName2}
            onChange={handleOnChange}
          ></textarea>

          <label htmlFor="category" className="mt-3">Purpose :</label>
          <select
            required
            value={data.category}
            name="category"
            onChange={handleOnChange}
            className="p-2 bg-slate-100 border rounded"
          >
            <option value="">Select Purpose</option>
            {productCategory.map((el, index) => (
              <option value={el.value} key={el.value + index}>
                {el.label}
              </option>
            ))}
          </select>

          <label htmlFor="date" className="mt-3">Booking Date :</label>
          <input
            type="date"
            id="date"
            value={data.date}
            name="date"
            onChange={handleOnChange}
            className="p-2 bg-slate-100 border rounded"
            required
          />

          <label htmlFor="sellingPrice" className="mt-3">Other :</label>
          <input
            type="text"
            id="sellingPrice"
            placeholder="other"
            value={data.sellingPrice}
            name="sellingPrice"
            onChange={handleOnChange}
            className="p-2 bg-slate-100 border rounded"
          />

          <label htmlFor="description" className="mt-3">Created by :</label>
          <textarea
            className="h-28 bg-slate-100 border resize-none p-1"
            placeholder="Created by"
            rows={3}
            name="description"
            value={data.description}
            readOnly
          />

          <button className="px-3 py-2 bg-red-600 text-white mb-10 hover:bg-red-700">
            Upload Entry
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadProduct;
