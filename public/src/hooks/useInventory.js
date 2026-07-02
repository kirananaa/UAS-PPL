import { useState, useEffect, useCallback, useMemo } from 'react'
import { seedData } from '../data/seedData.js'

const STORAGE_KEY = 'ramen_inventori_data'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (err) {
    console.error('Gagal membaca localStorage:', err)
  }
  // Jika belum ada data sama sekali, gunakan data contoh
  return seedData
}

function saveToStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (err) {
    console.error('Gagal menyimpan ke localStorage:', err)
  }
}

/** Menentukan status stok: 'aman' | 'menipis' | 'habis' */
export function getStatusStok(item) {
  if (item.jumlahStok <= 0) return 'habis'
  if (item.jumlahStok <= item.stokMinimum) return 'menipis'
  return 'aman'
}

export function useInventory() {
  const [items, setItems] = useState(loadFromStorage)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('semua')

  // Simpan otomatis ke localStorage setiap kali data berubah
  useEffect(() => {
    saveToStorage(items)
  }, [items])

  const addItem = useCallback((newItem) => {
    setItems((prev) => [...prev, { ...newItem, id: crypto.randomUUID() }])
  }, [])

  const updateItem = useCallback((updatedItem) => {
    setItems((prev) =>
      prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
    )
  }, [])

  const deleteItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  // Filter berdasarkan pencarian & status stok
  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        const q = searchQuery.toLowerCase()
        return (
          item.nama.toLowerCase().includes(q) ||
          item.kategori.toLowerCase().includes(q)
        )
      })
      .filter((item) => {
        if (filterStatus === 'semua') return true
        return getStatusStok(item) === filterStatus
      })
      .sort((a, b) => a.nama.localeCompare(b.nama))
  }, [items, searchQuery, filterStatus])

  // Ringkasan statistik
  const summary = useMemo(() => {
    const total = items.length
    const aman = items.filter((i) => getStatusStok(i) === 'aman').length
    const menipis = items.filter((i) => getStatusStok(i) === 'menipis').length
    const habis = items.filter((i) => getStatusStok(i) === 'habis').length
    return { total, aman, menipis, habis }
  }, [items])

  return {
    items: filteredItems,
    allItems: items,
    summary,
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    addItem,
    updateItem,
    deleteItem,
  }
}