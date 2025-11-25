import axios from "axios"
import { useEffect, useState } from "react"

const App = () => {
  const [images, setImages] = useState([])
  const [index, setIndex] = useState(1)

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await axios.get(
          `https://picsum.photos/v2/list?page=${index}&limit=16`
        )
        setImages(response.data)
      } catch (error) {
        console.log("Can't fetch images")
      }
    }
    getData()
  }, [index])

  return (
    <div className="bg-gray-900 h-screen overflow-auto pb-10 flex flex-col">
      <div className="flex-1">
        {images.length > 0 ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-5 py-5">
            {images.map((item, idx) => (
              <div key={idx}>
                <img
                  src={item.download_url}
                  className="w-full h-48 object-cover rounded"
                />
                <p className="text-xl text-white font-semibold">
                  {item.author}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-3xl font-bold">
            Loading.....
          </p>
        )}
      </div>

      <hr className="text-white mb-3 font-bold" />

      <div className="flex items-center justify-center">
        <button
          className={`px-4 cursor-pointer py-2 mx-2 rounded font-bold text-xl ${
            index === 1
              ? "text-gray-400 bg-amber-900"
              : "text-white bg-amber-600 active:scale-95"
          }`}
          onClick={() => {
            if (index > 1) {
              setIndex((prev) => prev - 1)
              setImages([])
            }
          }}
        >
          Prev
        </button>

        <p className="text-white font-bold text-xl">Page {index}</p>

        <button
          className="px-4 cursor-pointer active:scale-95 py-2 mx-2 text-white bg-amber-600 rounded font-bold text-xl"
          onClick={() => {
            setIndex((prev) => prev + 1)
            setImages([])
          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App
