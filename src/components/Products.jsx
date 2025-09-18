import { useState, useEffect } from "react";
import { sort } from "../common/utils";
import CustomModal from "./CustomModal";
import { useProduct } from "../customHooks/useProduct";
import useDebounce from "../customHooks/useDebounce";

const Products = () => {
  const {
    mappedProducts,
    setMappedProducts,
    setCartProducts,
  } = useProduct();

  const [products, setProducts] = useState([]);
  const [showProducts, setShowProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pages, setPages] = useState([]);
  const [detailsModal, setDetailsModal] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [editProductId, setEditProductId] = useState(null);
  const [tempProduct, setTempProduct] = useState([]);
  const [sortDetails, setSortDeatils] = useState({
    key: null,
    direction: "asc",
  });
  const [openFilter, setOpenFilter] = useState({
    name: false,
    category: false,
    price: false,
    status: false,
  });
  const [filters, setFilters] = useState({
    name: "",
    category: "",
    price: "",
    status: "",
  });

  // debouncing
  const debouncedFilter = useDebounce(filters);

  useEffect(() => {
    setProducts(Array.from(mappedProducts.entries()));
  }, []);

  useEffect(() => {
    if (
      !openFilter.name &&
      !openFilter.category &&
      !openFilter.price &&
      !openFilter.status
    ) {
      setProducts(Array.from(mappedProducts.entries()));
      setFilters({
        name: "",
        category: "",
        price: "",
        status: "",
      });
    }
  }, [openFilter]);

  useEffect(() => {
    if (
      openFilter.name ||
      openFilter.category ||
      openFilter.price ||
      openFilter.status
    ) {
      let filtered = products.filter(([_key, p]) => {
        if (
          debouncedFilter.name &&
          !p.name.toLowerCase().includes(debouncedFilter.name.toLowerCase())
        )
          return false;

        if (
          debouncedFilter.category &&
          !p.category
            .toLowerCase()
            .includes(debouncedFilter.category.toLowerCase())
        )
          return false;

        if (
          debouncedFilter.status &&
          !p.status.toLowerCase().includes(debouncedFilter.status.toLowerCase())
        )
          return false;

        if (debouncedFilter.price && p.price > Number(debouncedFilter.price))
          return false;

        return true;
      });
      setShowProducts(filtered);
    }
  }, [debouncedFilter, products, openFilter]);

  useEffect(() => {
    const startIndex = (currentPage - 1) * 10;
    setShowProducts(products.slice(startIndex, startIndex + 10));
  }, [products, currentPage]);

  useEffect(() => {
    const totalPages = Math.ceil(products.length / 10);
    const maxVisible = 10;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = startPage + maxVisible - 1;
    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = Math.max(1, endPage - maxVisible + 1);
    }
    const pages = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    setPages(pages);
  }, [currentPage, products]);

  const handleEdit = (product) => {
    setEditProductId(product.id);
    setTempProduct(product);
  };

  const handleDelete = (id) => {
    const updatedMap = new Map(mappedProducts);
    updatedMap.delete(id);
    setMappedProducts(updatedMap);
    const updatedProducts = Array.from(updatedMap.entries());
    setProducts(updatedProducts);

    if ((currentPage - 1) * 10 >= updatedProducts.length) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleDetails = (product) => {
    setSelectedProducts(product);
    setDetailsModal(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTempProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const updatedProduct = new Map(mappedProducts);
    updatedProduct.set(editProductId, tempProduct);
    setMappedProducts(updatedProduct);
    setProducts(Array.from(updatedProduct.entries()));
    setEditProductId(null);
    setTempProduct([]);
    setOpenFilter({
      name: false,
      category: false,
      price: false,
      status: false,
    });
  };

  const handleAddToCart = (product) => {
    setCartProducts((prevCartItems) => {
      const existingProduct = prevCartItems.find(
        (prev) => prev.id === product.id
      );
      if (existingProduct) {
        return prevCartItems.map((cart) =>
          cart.id === product.id
            ? { ...cart, quantity: cart.quantity + 1 }
            : cart
        );
      }
      return [...prevCartItems, { ...product, quantity: 1 }];
    });
  };

  const handleSort = (key) => {
    const {k,direction, sortedData} = sort(showProducts, key, sortDetails)
    setSortDeatils({ key:k, direction });
    setShowProducts(sortedData);
  };

  const getArrowSign = (k) => {
    if (sortDetails.key !== k) return "↕";
    return sortDetails.direction === "asc" ? "↑" : "↓";
  };

  const handleOpenFilter = (key, value) => {
    setOpenFilter((prev) => ({ ...prev, [key]: value }));
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center">
        <div className="overflow-x auto p-8 w-[90%]">
          <table className="min-w-full bg-gray-200 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th
                  className="border px-4 py-2 text-left cursor-pointer "
                  onClick={() => handleSort("id")}
                >
                  ID {getArrowSign("id")}
                </th>
                <th className="border px-4 py-2 text-left"> Image </th>
                <th className="border px-4 py-2 text-left cursor-pointer ">
                  Name
                  <span className="ml-2" onClick={() => handleSort("name")}>
                    {getArrowSign("name")}
                  </span>
                  {openFilter.name && (
                    <input
                      type="text"
                      placeholder="Search Name"
                      value={filters.name}
                      onChange={(e) =>
                        handleFilterChange("name", e.target.value)
                      }
                      className="text-sm ml-4 bg-white z-10"
                    />
                  )}
                  {!openFilter.name ? (
                    <span
                      onClick={() => handleOpenFilter("name", true)}
                      className="ml-4 cursor-pointer"
                    >
                      🔍
                    </span>
                  ) : (
                    openFilter.name && (
                      <span
                        className="ml-4 cursor-pointer"
                        onClick={() => handleOpenFilter("name", false)}
                      >
                        X
                      </span>
                    )
                  )}
                </th>
                <th className="border px-4 py-2 text-left cursor-pointer ">
                  Category
                  <span className="ml-2" onClick={() => handleSort("category")}>
                    {getArrowSign("category")}
                  </span>
                  {openFilter.category && (
                    <input
                      type="text"
                      placeholder="Search Category"
                      value={filters.category}
                      onChange={(e) =>
                        handleFilterChange("category", e.target.value)
                      }
                      className="text-sm ml-4 bg-white z-10"
                    />
                  )}
                  {!openFilter.category ? (
                    <span
                      onClick={() => handleOpenFilter("category", true)}
                      className="ml-4 cursor-pointer"
                    >
                      🔍
                    </span>
                  ) : (
                    openFilter.category && (
                      <span
                        className="ml-4 cursor-pointer"
                        onClick={() => handleOpenFilter("category", false)}
                      >
                        X
                      </span>
                    )
                  )}
                </th>
                <th className="border px-4 py-2 text-left cursor-pointer">
                  Price
                  <span className="ml-2" onClick={() => handleSort("price")}>
                    {getArrowSign("price")}
                  </span>
                  {openFilter.price && (
                    <input
                      type="text"
                      placeholder="Search Price"
                      value={filters.price}
                      onChange={(e) =>
                        handleFilterChange("price", e.target.value)
                      }
                      className="text-sm ml-4 bg-white z-10"
                    />
                  )}
                  {!openFilter.price ? (
                    <span
                      onClick={() => handleOpenFilter("price", true)}
                      className="ml-4 cursor-pointer"
                    >
                      🔍
                    </span>
                  ) : (
                    openFilter.price && (
                      <span
                        className="ml-4 cursor-pointer"
                        onClick={() => handleOpenFilter("price", false)}
                      >
                        X
                      </span>
                    )
                  )}
                </th>
                <th className="border px-4 py-2 text-left cursor-pointer ">
                  Stock
                  <span className="ml-2" onClick={() => handleSort("stock")}>
                    {getArrowSign("stock")}
                  </span>
                </th>
                <th className="border px-4 py-2 text-left cursor-pointer">
                  Status
                  <span className="ml-2" onClick={() => handleSort("status")}>
                    {getArrowSign("status")}
                  </span>
                  {openFilter.status && (
                    <input
                      type="text"
                      placeholder="Search Status"
                      value={filters.status}
                      onChange={(e) =>
                        handleFilterChange("status", e.target.value)
                      }
                      className="ml-4 text-sm bg-white z-10"
                    />
                  )}
                  {!openFilter.status ? (
                    <span
                      onClick={() => handleOpenFilter("status", true)}
                      className="ml-4 cursor-pointer"
                    >
                      🔍
                    </span>
                  ) : (
                    openFilter.status && (
                      <span
                        className="ml-4 cursor-pointer"
                        onClick={() => handleOpenFilter("status", false)}
                      >
                        X
                      </span>
                    )
                  )}
                </th>
                <th className="border px-4 py-2 text-left"> Action </th>
              </tr>
            </thead>
            <tbody>
              {showProducts.map(([key, product]) => {
                return (
                  <tr key={key}>
                    <td className="border px-4 py-2">{product.id}</td>
                    <td className="border px-4 py-2">{product.image}</td>
                    <td className="border px-4 py-2">
                      {editProductId === product.id ? (
                        <input
                          type="text"
                          name="name"
                          value={tempProduct.name}
                          onChange={handleChange}
                        />
                      ) : (
                        <div className="flex justify-start items-center gap-4">
                          <span>{product.name}</span>
                          <span>
                            <button
                              className={`border border-black rounded p-1 ${
                                product.status === "unavailable"
                                  ? "bg-gray-200"
                                  : "border-black border-2 bg-white hover:text-blue-700"
                              }`}
                              disabled={
                                product.status === "unavailable" ? true : false
                              }
                              onClick={() => handleAddToCart(product)}
                            >
                              Add to cart
                            </button>
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="border px-4 py-2">
                      {editProductId === product.id ? (
                        <input
                          className="border px-1"
                          type="text"
                          name="category"
                          value={tempProduct.category || ""}
                          onChange={handleChange}
                        />
                      ) : (
                        product.category
                      )}
                    </td>
                    <td className="border px-4 py-2">
                      {editProductId === product.id ? (
                        <input
                          type="text"
                          name="price"
                          value={tempProduct.price || ""}
                          onChange={handleChange}
                        />
                      ) : (
                        product.price
                      )}
                    </td>
                    <td className="border px-4 py-2">
                      {editProductId === product.id ? (
                        <input
                          type="number"
                          name="stock"
                          value={tempProduct.stock || ""}
                          onChange={handleChange}
                        />
                      ) : (
                        product.stock
                      )}
                    </td>
                    <td className="border px-4 py-2">
                      {editProductId === product.id ? (
                        <input
                          type="text"
                          name="status"
                          value={tempProduct.status || ""}
                          onChange={handleChange}
                        />
                      ) : (
                        product.status
                      )}
                    </td>
                    <td className="border px-4 py-2 flex justify-center items-center gap-2">
                      <button
                        className="border rounded bg-blue-200 p-2"
                        id="edit"
                        onClick={
                          editProductId === product.id
                            ? () => handleSave()
                            : () => handleEdit(product)
                        }
                      >
                        {editProductId === product.id ? "save" : "edit"}
                      </button>
                      <button
                        className="border rounded bg-blue-200 p-2"
                        id="delete"
                        onClick={(e) => handleDelete(product.id)}
                      >
                        delete
                      </button>
                      <button
                        className="border rounded bg-blue-200 p-2"
                        id="details"
                        onClick={(e) => handleDetails(product)}
                      >
                        details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex gap-2 m-4">
          <span
            className={`px-2 py-1 border rounded cursor-pointer ${
              currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
          >
            &lt;
          </span>
          {pages.map((p) => (
            <span
              key={p}
              className={`px-2 py-1 border rounded cursor-pointer ${
                currentPage === p ? "bg-blue-500 text-white" : ""
              }`}
              onClick={() => setCurrentPage(p)}
            >
              {p}
            </span>
          ))}
          <span
            className={`px-2 py-1 border rounded cursor-pointer ${
              currentPage === Math.ceil(products.length / 10)
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
            onClick={() =>
              currentPage < Math.ceil(products.length / 10) &&
              setCurrentPage(currentPage + 1)
            }
          >
            &gt;
          </span>
        </div>
      </div>
      {detailsModal && (
        <CustomModal
          showModal={detailsModal}
          closeModal={setDetailsModal}
          products={selectedProducts}
        />
      )}
    </>
  );
};

export default Products;
