// type LoadingSpinnerProps = {
//   title: string
//   subtitle: string
//   className?: string
// }

// export default function LoadingSpinner({ title, subtitle, className = '' }: LoadingSpinnerProps) {
//   return (
//     <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8 ${className}`}>
//       <div className="max-w-5xl mx-auto">
//         <div className="text-center mb-12">
//           <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl mb-6 shadow-lg">
//             <Loader2 className="w-10 h-10 text-white animate-spin" />
//           </div>
//           <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 bg-clip-text text-transparent mb-4">
//             {title}
//           </h1>
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
//             {subtitle}
//           </p>
//         </div>

//         <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
//           <div className="p-8 sm:p-12">
//             <div className="animate-pulse space-y-8">
//               <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
//                 <div className="xl:col-span-2 space-y-8">
//                   <div className="h-20 bg-gray-200 rounded-2xl"></div>
//                   <div className="h-20 bg-gray-200 rounded-2xl"></div>
//                   <div className="h-20 bg-gray-200 rounded-2xl"></div>
//                   <div className="h-32 bg-gray-200 rounded-2xl"></div>
//                 </div>
//                 <div className="xl:col-span-1">
//                   <div className="h-64 bg-gray-200 rounded-3xl"></div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// } 