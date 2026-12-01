
export const getData = async ()=> {
   try{
          const response = await fetch("http://localhost:3000/plants");

        if (!response.ok) {
            throw new Error("Error fetch data");

        }
        
        const plantes = response.json();
        return plantes
        console.log(await plantes);
    }catch (error){
        console.log(error)
    }
    
}

