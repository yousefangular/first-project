import {create} from 'zustand'

export const useProductsStore = create((set)=> ({
    products : [],
    setProducts : (products) => set ({products}),
    createProduct : async (newProduct) => {
        if(!newProduct.name || !newProduct.price || !newProduct.image){
            return {success :false , message : "please fill all fields."}
        } 

        const res = await fetch("/api/products" , {
            method :"POST",
            headers:{
                "Content-Type" : "application/json"
            },
            body:JSON.stringify(newProduct)
        })
        const data = await res.json();
        set((state) => ({products : [...state.products , data.data]}));
        return {success : true , message : "product created"}
    },
    fetchProducts : async ()=>{
        const res = await fetch('/api/products');
        const data = await res.json();
        set({products :data.data});
    },
    deletProduct : async (id)=>{
        const res = await fetch(`/api/products/${id}` , 
            {method:"DELETE",});
        const data = await res.json();

        // if(!data.success){ return {success:false , message:data.message}};

        set(state => ({products: state.products.filter(prod => prod._id !== id)}))

        return {success : true , message:data.message}
    },
     updateDBProduct : async (id  , updateProd) =>{
        const res = await fetch(`/api/products/${id}` , {
            method : "PATCH",
            headers:{
                "Content-Type" :"application/json",
            },
            body: JSON.stringify(updateProd)
        })
        const data = await res.json();
        set((state)=>({
            products : state.products.map((prod)=> (prod._id === id ? data.data : prod))
        }))
     }
}))