import React, { useState } from "react";

// const credentials = [
//   { username: "info@creativedesign.com.bd", pass: "12345678", role: "Admin" },
//   { username: "merchant@creativedesign.com.bd", pass: "12345678", role: "Merchant" },
//   { username: "deliveryman@creativedesign.com.bd", pass: "12345678", role: "Rider" },
// ];

const CredentialsTable = ({credentials}) => {
  const [isOpen, setOpen] = useState(false);
  const toggleMenu = () => setOpen(prev => !prev);

  return (
    <div className="">
      <div className="flex mt-4 items-center gap-3">
        <h1 className="text-xl font-semibold">CREDENTIALS</h1>
        <button className="text-3xl border border-gray-400 rounded-md px-2   font-bold" onClick={toggleMenu}>
          {isOpen ? "-" : "+"}
        </button>
      </div>

      {isOpen && (
        <div className="mt-4 px-4 py-6 space-y-4">
          {credentials.map((user, index) => (
            <div
              key={index}
              className="bg-white border border-gray-300 rounded-lg shadow-sm p-4"
            >
              <p><span className="font-semibold">Username:</span> {user.username}</p>
              <p><span className="font-semibold">Password:</span> {user.pass}</p>
              <p><span className="font-semibold">Role:</span> {user.role}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CredentialsTable;
