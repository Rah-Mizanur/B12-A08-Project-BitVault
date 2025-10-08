const getStoredData = () => {
    const StoredDataStr = localStorage.getItem("Applist")
    if (StoredDataStr) {
        const storedData = JSON.parse(StoredDataStr)
        return storedData
    } else {
        return [];
    }
}

const addToAppsDB = id => {
    const storedData = getStoredData(id);
    if(storedData.includes(id)) {
        alert('Id already exist')
    }
    else{
        storedData.push(id)
        const data = JSON.stringify(storedData)
        localStorage.setItem("Applist" , data)
        
    }

}




export { addToAppsDB, getStoredData};
