// Data export/import utility for backup and restoration
import { storage } from "./client-storage";

export function exportDataAsJSON() {
  const data = storage.exportData();
  const json = JSON.stringify(data, null, 2);
  
  // Create a blob and download
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `optical-care-backup-${new Date().toISOString().split("T")[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function importDataFromJSON(file: File): Promise<boolean> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);
        const success = storage.importData(data);
        resolve(success);
      } catch (error) {
        reject(new Error("Invalid JSON file"));
      }
    };
    
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsText(file);
  });
}

export function downloadDataAsCSV() {
  const data = storage.exportData();
  let csv = "";
  
  // Products CSV
  csv += "PRODUCTS\n";
  csv += "ID,Name,Description,Price,Cost,Category,Stock,Image\n";
  data.products.forEach((p) => {
    csv += `${p.id},"${p.name.replace(/"/g, '""')}","${p.description.replace(/"/g, '""')}",${p.price},${p.cost},"${p.category}",${p.stock},"${p.image}"\n`;
  });
  
  csv += "\nORDERS\n";
  csv += "ID,Customer Name,Email,Phone,Status,Total,Created At\n";
  data.orders.forEach((o) => {
    csv += `${o.id},"${o.customerDetails.name}","${o.customerDetails.email}","${o.customerDetails.phone}","${o.status}",${o.total},"${o.createdAt}"\n`;
  });
  
  csv += "\nMESSAGES\n";
  csv += "ID,Name,Email,Phone,Message,Created At\n";
  data.messages.forEach((m) => {
    csv += `${m.id},"${m.name.replace(/"/g, '""')}","${m.email}","${m.phone}","${m.message.replace(/"/g, '""')}","${m.createdAt}"\n`;
  });
  
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `optical-care-data-${new Date().toISOString().split("T")[0]}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getDataStats() {
  return {
    products: storage.getProducts().length,
    orders: storage.getOrders().length,
    messages: storage.getMessages().length,
    totalRevenue: storage.getOrders().reduce((sum, o) => sum + o.total, 0),
    lastExportedAt: localStorage.getItem("optical_care_last_export"),
  };
}
