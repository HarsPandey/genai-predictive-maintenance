"use client";

interface Props{
    data:any[]
}

export default function DatasetPreview({data}:Props){

if(data.length===0){

return null

}

const columns=Object.keys(data[0])

return(

<section className="max-w-7xl mx-auto mt-10">

<div className="bg-slate-900 rounded-xl p-8 overflow-auto">

<h2 className="text-3xl font-bold text-cyan-400 mb-6">

Dataset Preview

</h2>

<table className="min-w-full">

<thead>

<tr>

{columns.map(col=>(

<th key={col} className="border p-3">

{col}

</th>

))}

</tr>

</thead>

<tbody>

{data.slice(0,10).map((row,index)=>(

<tr key={index}>

{columns.map(col=>(

<td key={col} className="border p-2">

{row[col]}

</td>

))}

</tr>

))}

</tbody>

</table>

</div>

</section>

)

}