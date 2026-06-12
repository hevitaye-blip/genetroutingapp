export default function Contact() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-yellow-500">
        Contact Page
      </h1>
     <div className="mt-6 space-y-2 text-center text-gray-700 text-lg">
  
  <p className="flex items-center justify-center gap-2">
    📧 <span>Email:</span> 
    <span className="font-semibold text-blue-600">genet@gmail.com</span>
  </p>

  <p className="flex items-center justify-center gap-2">
    📞 <span>Phone:</span> 
    <span className="font-semibold text-green-600">+25100000000</span>
  </p>

  <p className="flex items-center justify-center gap-2">
    📍 <span>Location:</span> 
    <span className="font-semibold text-red-600">Addis Ababa, Ethiopia</span>
 
      
    </p>

</div>
    </div>
  )
}