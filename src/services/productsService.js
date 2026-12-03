
import {
  collection,
  getDocs,
  getDoc,
  doc,
  addDoc,
  onSnapshot,
  updateDoc,
  deleteDoc
} from 'firebase/firestore'

import { db } from '../firebase/config'

const productsRef = collection(db, 'products')

// Traer todos los productos
export const getProducts = async () => {
  const snapshot = await getDocs(productsRef)

  return snapshot.docs.map(productDoc => ({
    id: productDoc.id,
    ...productDoc.data()
  }))
}

// Traer un producto por ID
export const getProductById = async (id) => {
  const productSnapshot = await getDoc(doc(productsRef, id))

  if (productSnapshot.exists()) {
    return {
      id: productSnapshot.id,
      ...productSnapshot.data()
    }
  }

  return null
}

// Escuchar cambios en tiempo real
export const subscribeToProducts = (callback, onError) => {
  return onSnapshot(
    productsRef,
    snapshot => {
      const products = snapshot.docs.map(productDoc => ({
        id: productDoc.id,
        ...productDoc.data()
      }))

      callback(products)
    },
    error => {
      if (onError) onError(error)
    }
  )
}

// Crear un producto
export const createProduct = async (productData) => {
  const productRef = await addDoc(productsRef, productData)
  return productRef.id
}

// Actualizar un producto
export const updateProduct = async (id, productData) => {
  const productRef = doc(productsRef, id)
  await updateDoc(productRef, productData)
}

// Eliminar un producto
export const deleteProduct = async (id) => {
  const productRef = doc(productsRef, id)
  await deleteDoc(productRef)
}
