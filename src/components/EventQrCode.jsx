import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { query, collection, where, getDocs } from 'firebase/firestore';
import { db } from '../hook/fireBase';
import { QRCodeCanvas } from 'qrcode.react';
import toast from 'react-hot-toast';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

export default function EventQrCode() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [searchName, setSearchName] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  const handleSearch = async () => {
    if (!eventId) {
      toast.error('Event ID is not available.');
      return;
    }

    if (!searchName.trim()) {
      toast.error('Please enter a name to search.');
      return;
    }

    try {
      const q = query(collection(db, 'moi'), where('eventId', '==', eventId));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const result = querySnapshot.docs
          .map((doc) => doc.data())
          .filter((item) =>
            item.name.toLowerCase() === searchName.trim().toLowerCase()
          );

        if (result.length > 0) {
          setSearchResult(result);
        } else {
          setSearchResult([]);
          toast.error('No results found.');
        }
      } else {
        setSearchResult([]);
        toast.error('No results found.');
      }
    } catch (error) {
      console.error('Error searching documents: ', error);
      toast.error('An error occurred while searching.');
    }
  };

  const downloadPdf = () => {
    const doc = new jsPDF({ format: 'a5' }); // Set the format to A5 (half of A4)
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;

    // Title Section
    doc.setFontSize(14); // Reduced font size
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'bold');
    doc.text('Thanks For Visiting', pageWidth / 2, 15, { align: 'center' });

    // Subtitle Section
    doc.setFontSize(12); // Reduced font size
    doc.setFont('helvetica', 'normal');
    doc.text('Moi Receipt', pageWidth / 2, 25, { align: 'center' });

    // Prepare the data for the table
    const tableColumnHeaders = ['Name', 'Place', 'Relation', 'Designation', 'Amount'];
    const tableRows = searchResult.map((item) => [
      item.name,
      item.place,
      item.relation,
      item.designation,
      `₹${item.amount}`,
    ]);

    // Add table with reduced font size and padding
    const startY = 35;
    doc.autoTable({
      head: [tableColumnHeaders],
      body: tableRows,
      startY: startY,
      styles: {
        halign: 'center',
        valign: 'middle',
        fontSize: 10, // Smaller font size for content
        cellPadding: 4, // Reduced cell padding
      },
      headStyles: {
        fillColor: [0, 123, 255],
        textColor: [255, 255, 255],
        fontSize: 12, // Smaller font size for header
      },
      alternateRowStyles: {
        fillColor: [240, 240, 240],
      },
    });

    // Save the PDF
    doc.save('search_results.pdf');
  };

  const downloadQrCode = () => {
    const canvas = document.getElementById('qrCodeCanvas');
    const qrImage = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = qrImage;
    link.download = `event_qr_code.png`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="max-w-6xl w-full bg-white shadow-lg rounded-lg p-6 flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6">
        {/* Left Column: QR Code */}
        <div className="flex-1 flex flex-col items-center justify-center border-r border-gray-200 md:pr-6">
          <QRCodeCanvas
            id="qrCodeCanvas"
            value={`${window.location.origin}/event/${eventId}`}
            size={256}
            className="mb-4"
          />
          <p className="text-lg font-semibold text-center">
            Scan the QR Code to access the event
          </p>
          <button
            onClick={downloadQrCode}
            className="mt-4 py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Download QR Code
          </button>
        </div>

        {/* Right Column: Search by Name */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-6 text-center">Search by Name</h2>
          <div className="flex flex-col items-center space-y-4">
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              className="px-4 py-2 w-full md:w-2/3 rounded-md border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter name"
            />
            <button
              onClick={handleSearch}
              className="py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
            >
              Search
            </button>
          </div>

          <div className="mt-6">
            {searchResult === null ? (
              <p className="text-center text-gray-500">Enter a name and click search to see results.</p>
            ) : searchResult.length === 0 ? (
              <p className="text-center text-gray-500">No results found.</p>
            ) : (
              <div className="mt-4">
                <h3 className="text-xl font-semibold text-center">Search Results</h3>
                <div className="flex justify-center mt-6">
                  <div className="w-full max-w-3xl">
                    {searchResult.map((item, index) => (
                      <div
                        key={index}
                        className="bg-white shadow rounded-lg p-6 mb-6 flex flex-col justify-between"
                      >
                        <h4 className="text-lg font-semibold mb-4 text-center">
                          Details for {item.name}
                        </h4>
                        <table className="min-w-full divide-y divide-gray-200">
                          <tbody>
                            <tr>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">Name</td>
                              <td className="px-6 py-4 text-sm text-gray-500">{item.name}</td>
                            </tr>
                            <tr>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">Place</td>
                              <td className="px-6 py-4 text-sm text-gray-500">{item.place}</td>
                            </tr>
                            <tr>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">Relation</td>
                              <td className="px-6 py-4 text-sm text-gray-500">{item.relation}</td>
                            </tr>
                            <tr>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">Designation</td>
                              <td className="px-6 py-4 text-sm text-gray-500">{item.designation}</td>
                            </tr>
                            <tr>
                              <td className="px-6 py-4 text-sm font-medium text-gray-900">Amount</td>
                              <td className="px-6 py-4 text-sm text-gray-500">₹{item.amount}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-center space-x-4 mt-6">
            <button
              onClick={downloadPdf}
              className="py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Download PDF
            </button>
            <button
              onClick={() => navigate('/')}
              className="py-2 px-4 bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
