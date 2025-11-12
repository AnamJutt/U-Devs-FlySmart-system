import React from 'react'


export default function ModalConfirm({ message, onConfirm, onCancel }){
return (
<div className="fixed inset-0 bg-black/30 flex items-center justify-center">
<div className="bg-white p-6 rounded shadow max-w-sm">
<div className="mb-4">{message}</div>
<div className="flex justify-end gap-3">
    <button onClick={onCancel} className="px-3 py-1 border rounded">Cancel</button>
    <button onClick={onConfirm} className="px-3 py-1 bg-red-600 text-white rounded">Confirm</button>
</div>
</div>
</div>
)
}