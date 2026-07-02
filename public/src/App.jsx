import { useState, useCallback } from 'react'
import Header from './components/Header.jsx'
import SummaryCards from './components/SummaryCards.jsx'
import Toolbar from './components/Toolbar.jsx'
import InventoryTable from './components/InventoryTable.jsx'
import ItemFormModal from './components/ItemFormModal.jsx'
import Toast from './components/Toast.jsx'
import Footer from './components/Footer.jsx'
import { useInventory } from './hooks/useInventory.js'

export default function App() {
  const {
    items,
    summary,
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    addItem,
    updateItem,
    deleteItem,
  } = useInventory()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [toast, setToast] = useState({ message: '', visible: false })

  const showToast = useCallback((message) => {
    setToast({ message, visible: true })
    setTimeout(() => setToast({ message: '', visible: false }), 2200)
  }, [])

  const handleTambah = () => {
    setEditingItem(null)
    setModalOpen(true)
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setModalOpen(true)
  }

  const handleClose = () => {
    setModalOpen(false)
    setEditingItem(null)
  }

  const handleSave = (payload) => {
    if (payload.id) {
      updateItem(payload)
      showToast(`"${payload.nama}" berhasil diperbarui`)
    } else {
      addItem(payload)
      showToast(`"${payload.nama}" berhasil ditambahkan`)
    }
    handleClose()
  }

  const handleDelete = (id) => {
    deleteItem(id)
    showToast('Bahan berhasil dihapus')
    handleClose()
  }

  return (
    <>
      <Header />

      <main className="container">
        <SummaryCards summary={summary} />

        <Toolbar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          onTambah={handleTambah}
        />

        <InventoryTable items={items} onEdit={handleEdit} />
      </main>

      <Footer />

      <ItemFormModal
        isOpen={modalOpen}
        editingItem={editingItem}
        onClose={handleClose}
        onSave={handleSave}
        onDelete={handleDelete}
      />

      <Toast message={toast.message} visible={toast.visible} />
    </>
  )
}