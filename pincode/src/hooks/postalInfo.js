import { useState, useEffect } from "react";

function postalInfo(branch) {
  const [postalData, setPostalData] = useState(null);
  useEffect(() => {
    fetch(`https://api.postalpincode.in/postoffice/${branch}`)
    .then((res) => res.json())
    .then((res) => setPostalData(res[0].PostOffice))
    console.log(postalData);
    
  }, [branch])
  console.log(postalData);
  return postalData;    
}

export default postalInfo;