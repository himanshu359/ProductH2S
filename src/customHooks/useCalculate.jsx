import React, { useEffect, useState } from "react";
import { useProduct } from "../context/ProductContext";

const useCalculate = () => {
  const { mappedProducts,totalBill } = useProduct();
  const [dashboardData, setDashboardData] = useState({
    totalProducts: 0,
    totalRevenue: 0,
    lowStockItem: 0,
    categoriesCount: 0,
  });

  useEffect(() => {
    let lowStockCount = 0;
    const categories = new Set();
    for (const product of mappedProducts.values()) {
      if (product.stock < 100) {
        lowStockCount++;
      }
      categories.add(product.category);
    }
    console.log(categories)
    setDashboardData({
      totalProducts: mappedProducts.size,
      totalRevenue:totalBill,
      lowStockItem: lowStockCount,
      categoriesCount: categories.size,
    });
  }, [mappedProducts, totalBill]);

  return Object.entries(dashboardData).map(([Key, value], index) => ({
    id: index + 1,
    title: Key,
    count: value,
  }));
};

export default useCalculate;
