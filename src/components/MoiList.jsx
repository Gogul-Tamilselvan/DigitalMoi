import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../hook/fireBase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import toast from 'react-hot-toast';
import jsPDF from 'jspdf';  // Import jsPDF
import 'jspdf-autotable';   // Import the autotable plugin
import * as XLSX from 'xlsx'; // Import xlsx for Excel export

export default function MoiList() {
  const { eventId } = useParams();
  const [moiList, setMoiList] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const navigate = useNavigate();  // useNavigate hook to navigate to different pages

  useEffect(() => {
    const fetchMoiList = async () => {
      try {
        const q = query(
          collection(db, 'moi'),
          where('eventId', '==', eventId)
        );
        const querySnapshot = await getDocs(q);
        const mois = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }));
        setMoiList(mois);

        // Calculate the total amount, ensuring 'amount' is treated as a number
        const total = mois.reduce((sum, moi) => sum + (Number(moi.amount) || 0), 0);  // Ensure amount is a number
        setTotalAmount(total);
      } catch (error) {
        toast.error('Failed to fetch moi list');
      }
    };

    fetchMoiList();
  }, [eventId]);

  // Download PDF function with table
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Moi List', 14, 20);
    
    // Table Header
    const headers = ['Name', 'Place', 'Relation', 'Amount'];
    const rows = moiList.map(moi => [
      moi.name,
      moi.place,
      moi.relation,
      Number(moi.amount) || 0 // Remove Rupee symbol and show only the number
    ]);

    // Add table to the document
    doc.autoTable({
      startY: 30, // Start position for the table
      head: [headers],
      body: rows,
      theme: 'grid',
      headStyles: {
        fillColor: [22, 160, 133], // Greenish header color
        textColor: 255,
      },
      bodyStyles: {
        fontSize: 10,
      }
    });

    // Add total amount at the end of the table
    const finalY = doc.lastAutoTable.finalY + 10; // Get the bottom Y position after the table
    doc.text(`Total Amount: ${totalAmount}`, 14, finalY);  // Show total amount without Rupee symbol

    // Save the PDF
    doc.save('moi-list.pdf');
  };

  // Excel Download with colored header
  const downloadExcel = () => {
    const header = ['Name', 'Place', 'Relation', 'Amount'];
    const rows = moiList.map(moi => [
      moi.name,
      moi.place,
      moi.relation,
      Number(moi.amount) || 0 // Remove Rupee symbol and show only the number
    ]);
  
    // Create worksheet
    const ws = XLSX.utils.aoa_to_sheet([header, ...rows]);
  
    // Apply styles to the header row
    const headerCells = ['A1', 'B1', 'C1', 'D1']; // Header cells for Name, Place, Relation, Amount
  
    headerCells.forEach(cell => {
      if (!ws[cell]) ws[cell] = {};
      ws[cell].s = {
        fill: {
          fgColor: { rgb: '4CAF50' }  // Green background color (change to any color you prefer)
        },
        font: { bold: true, color: { rgb: 'FFFFFF' } },  // Bold white font
      };
    });
  
    // Set column widths (optional)
    ws['!cols'] = [
      { wpx: 150 },  // Width for the 'Name' column
      { wpx: 150 },  // Width for the 'Place' column
      { wpx: 150 },  // Width for the 'Relation' column
      { wpx: 150 },  // Width for the 'Amount' column
    ];
  
    // Create a workbook
    const wb = { Sheets: { 'Sheet1': ws }, SheetNames: ['Sheet1'] };
  
    // Export to Excel
    XLSX.writeFile(wb, 'moi-list.xlsx');
  };
  

  // Navigate to "Add Moi" page
  const navigateToAddMoi = () => {
    navigate(`/moi/add/${eventId}`);  // Replace '/add-moi' with the actual route to your add moi page
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Moi List</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Place
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Relation
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {moiList.map((moi) => (
                  <tr key={moi.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {moi.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {moi.place}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {moi.relation}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {Number(moi.amount) || 0} {/* Remove Rupee symbol */}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gray-50">
                  <td colSpan="3" className="px-6 py-4 text-right font-medium">
                    Total Amount:
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                    {totalAmount}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Buttons to download PDF, Excel, and navigate to Add Moi page */}
        <div className="mt-6 flex gap-4">
          <button
            onClick={downloadPDF}
            className="px-4 py-2 bg-blue-600 text-white rounded-md shadow-sm hover:bg-blue-700"
          >
            Download PDF
          </button>
          <button
            onClick={downloadExcel}
            className="px-4 py-2 bg-yellow-600 text-white rounded-md shadow-sm hover:bg-yellow-700"
          >
            Download Excel
          </button>
          <button
            onClick={navigateToAddMoi}
            className="px-4 py-2 bg-purple-600 text-white rounded-md shadow-sm hover:bg-purple-700"
          >
            Add Moi
          </button>
        </div>
      </div>
    </div>
  );
}
