// import { CheckCircle, XCircle, Sparkles, Copy, Check } from 'lucide-react' // ToDo: Remove luicicid-react
// import { useState } from 'react'

// type AlertType = 'success' | 'error'

// type AlertMessageProps = {
//   type: AlertType
//   title: string
//   message: string
//   className?: string
//   copyText?: string // Optional text to copy when clipboard icon is clicked
// }

// export default function AlertMessage({ type, title, message, className = '', copyText }: AlertMessageProps) {
//   const [copied, setCopied] = useState(false)
//   const baseClasses = "mb-8 rounded-2xl p-6 shadow-lg"

//   const handleCopy = async () => {
//     if (!copyText) return

//     try {
//       await navigator.clipboard.writeText(copyText)
//       setCopied(true)
//       setTimeout(() => setCopied(false), 2000) // Reset after 2 seconds
//     } catch (err) {
//       console.error('Failed to copy to clipboard:', err)
//     }
//   }

//   const variants = {
//     success: {
//       container: "bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 animate-in slide-in-from-top duration-300",
//       icon: <CheckCircle className="w-8 h-8 text-emerald-600" />,
//       titleColor: "text-emerald-800",
//       messageColor: "text-emerald-700",
//       decoration: <Sparkles className="w-6 h-6 text-emerald-500 animate-pulse" />
//     },
//     error: {
//       container: "bg-gradient-to-r from-red-50 to-rose-50 border border-red-200",
//       icon: <XCircle className="w-8 h-8 text-red-600" />,
//       titleColor: "text-red-800",
//       messageColor: "text-red-700",
//       decoration: null
//     }
//   }

//   const variant = variants[type]

//   return (
//     <div className={`${baseClasses} ${variant.container} ${className}`}>
//       <div className="flex items-center">
//         <div className="flex-shrink-0">
//           {variant.icon}
//         </div>
//         <div className="ml-4 flex-grow">
//           <h3 className={`text-lg font-semibold ${variant.titleColor}`}>{title}</h3>
//           <p className={`${variant.messageColor} mt-1`}>{message}</p>
//         </div>
//         <div className="ml-auto flex items-center space-x-2">
//           {copyText && (
//             <button
//               onClick={handleCopy}
//               className={`p-2 rounded-lg transition-all duration-200 ${copied
//                 ? 'bg-emerald-100 text-emerald-600'
//                 : 'bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800'
//                 }`}
//               title={copied ? 'Copied!' : `Copy ${copyText}`}
//             >
//               {copied ? (
//                 <Check className="w-4 h-4" />
//               ) : (
//                 <Copy className="w-4 h-4" />
//               )}
//             </button>
//           )}
//           {variant.decoration && (
//             <div>
//               {variant.decoration}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// } 