import React, { useState } from "react";

const credentials = [
  { username: "info@creativedesign.com.bd", pass: "12345678", role: "Admin" },
  { username: "merchant@creativedesign.com.bd", pass: "12345678", role: "Merchant" },
  { username: "deliveryman@creativedesign.com.bd", pass: "12345678", role: "Rider" },
];

const CourierCredentialsTable = () => {
  const [isOpen, setOpen] = useState(false);
  return (
    <div className="w-[90%] mx-auto">

      <div className="flex mt-4 items-center gap-3">
        <h1 className=" text-xl">CREDENTIALS</h1>

        <select onChange={(e)=>setOpen(e.target.value)} defaultValue="Select" className="select outline-0 ">
          <option disabled={true}>Select</option>
          <option>Open</option>
          <option>Hide</option>

        </select>
      </div>

  <div className="mt-4">
  {isOpen==='Open' && (
      <div className="w-full md:w-[80%] md:mx-auto  px-4 py-6">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm md:text-base border border-gray-300 rounded-lg shadow-sm">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-3 border">Username</th>
                <th className="px-4 py-3 border">Password</th>
                <th className="px-4 py-3 border">Role</th>
              </tr>
            </thead>
            <tbody>
              {credentials.map((user, index) => (
                <tr
                  key={index}
                  className="bg-white even:bg-gray-50 hover:bg-gray-100 transition"
                >
                  <td className="px-4 py-2 border whitespace-nowrap">{user.username}</td>
                  <td className="px-4 py-2 border whitespace-nowrap">{user.pass}</td>
                  <td className="px-4 py-2 border whitespace-nowrap">{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
     )
   }
  </div>
    </div>
  );
};

export default CourierCredentialsTable;
