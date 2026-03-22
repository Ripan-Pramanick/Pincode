import { useState, useEffect } from 'react';

function usePincode(pincode) {
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch(`https://api.postalpincode.in/pincode/${pincode}`)
    .then((res) => res.json())
    .then((res) => setData(res[0].PostOffice))
    console.log(data);
    
  }, [pincode])
  console.log(data);
  return data;    
}

export default usePincode;

