import React from 'react'
import { EyeIcon } from '../ActionButtons/ActionButtons'

interface LayerData {
    id: string | number
    layer: string
    retention: string
    premiumRate: string
    mdp: string
    maxPrem: string
    reinstatement: string
    reinstatementPremium: string
}

interface LayerTableProps {
    data: LayerData[]
    onView: (layer: LayerData) => void
    className?: string
}

const LayerTable: React.FC<LayerTableProps> = ({
    data,
    onView,
    className = '',
}) => {
    const headers = [
        'LAYER',
        'RETENTION',
        'PREMIUM RATE',
        'MDP',
        'MAX PREM',
        'REINSTATEMENT',
        'REINSTATEMENT PREMIUM',
        'ACTION',
    ]

    return (
        <div className={`overflow-x-auto ${className}`}>
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        {headers.map((header, index) => (
                            <th
                                key={index}
                                scope="col"
                                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {data.map((row) => (
                        <tr key={row.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {row.layer}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {row.retention}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {row.premiumRate}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {row.mdp}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {row.maxPrem}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {row.reinstatement}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {row.reinstatementPremium}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button
                                    onClick={() => onView(row)}
                                    className="text-indigo-600 hover:text-indigo-900"
                                >
                                    <button
                                        className="icon-button"
                                        onClick={() => {}}
                                        aria-label="View details"
                                        style={{ color: 'var(--action-view)' }}
                                    >
                                        <EyeIcon />
                                    </button>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default LayerTable
