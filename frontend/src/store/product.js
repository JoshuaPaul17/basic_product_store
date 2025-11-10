import {create} from "zustand";

export const useProductStore = create(set => ({
    products: [],
    loading: false,
    error: null,

    setProducts: products => {set({products, error: null})},
    createProduct: async (newProduct) => {
        if (!newProduct.name || !newProduct.price || !newProduct.image) {
            return {success: false, message: "Please fill in all fields"};
        }

        set({loading: true, error: null});

        try {
            const res = await fetch('/api/products', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newProduct)
            });
            if (!res.ok) throw new Error('Could not fetch products');

            const data = await res.json();
            if (!data.success) throw new Error(`Could not get products' data`);

            set(state => ({products: [...state.products, data.data], loading: false}));
            return {success: true, message: "Product created successfully"};
        } catch (error) {
            set({loading: false, error: error.message});
            return {success: false, message: `Error creating product: ${error.message}`};
        }
    },
    fetchProducts: async () => {
        set({loading: true, error: null});

        try {
            const res = await fetch(`/api/products`);
            if (!res.ok) throw new Error('Could not fetch products');

            const data = await res.json();
            if (!data.success) throw new Error(`Could not get products' data`);

            set({products: data.data || [], loading: false});
        } catch (error) {
            set({loading: false, error: error.message});
            return {success: false, message: `Error fetching product(s): ${error.message}`};
        }
    },
    updateProduct: async (productId, updatedProduct) => {
        set({loading: true, error: null});

        try {
            const res = await fetch(`/api/products/${productId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedProduct)
            });
            if (!res.ok) throw new Error('Could not fetch product');

            const data = await res.json();
            if (!data.success) throw new Error(`Could not get product's data`);

            set(state => ({
                products: state.products.map(product => (product._id == productId ? data.data : product)),
                loading: false
            }));
            return {success: true, message: "Product updated successfully"};
        } catch (error) {
            set({loading: false, error: error.message});
            return {success: false, message: `Error updating product: ${error.message}`};
        }
    },
    deleteProduct: async (productId) => {
        set({loading: true, error: null});

        try {
            const res = await fetch(`/api/products/${productId}`, {
                method: "DELETE"
            });
            if (!res.ok) throw new Error('Could not fetch product');

            const data = await res.json();
            if (!data.success) throw new Error(`Could not get product's data`);

            set(state => ({
                products: state.products.filter(product => product._id !== productId),
                loading: false
            }));
            return {success: true, message: `Product deleted successfully`};
        } catch (error) {
            set({loading: false, error: error.message});
            return {success: false, message: `Error deleting product: ${error.message}`};
        }
    }
}));
