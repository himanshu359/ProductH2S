

const CustomModal = ({showModal,closeModal,products}) => {
  return (showModal && 
    <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] max-w-md relative">
        <button
          onClick={()=>closeModal(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          X
        </button>

        <h2 className="text-xl font-semibold mb-4">Product Details</h2>
        <p><b>ID:</b> {products.id}</p>
        <p><b>Name:</b> {products.name}</p>
        <p><b>Category:</b> {products.category}</p>
        <p><b>Price:</b> {products.price}</p>
        <p><b>Stock:</b> {products.stock}</p>
        <p><b>Status:</b> {products.status}</p>
      </div>
    </div>
  );
}

export default CustomModal