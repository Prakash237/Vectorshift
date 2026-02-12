// submit.js

// export const SubmitButton = () => {

//     return (
//         <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
//             <button type="submit">Submit</button>
//         </div>
//     );
// }






// export async function submitPipeline(nodes, edges) {
//   const res = await fetch("http://localhost:8000/pipelines/parse", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ nodes, edges }),
//   });

//   const data = await res.json();

//   alert(
//     `Pipeline Result:
// Nodes: ${data.nodes}
// Edges: ${data.edges}
// DAG: ${data.dag}`
//   );
// }










// submit.js
import { useStore } from "./store";

export const SubmitButton = () => {
  const { nodes, edges } = useStore();

  const submitPipeline = async () => {
    const pipeline = {
      nodes,
      edges
    };

    try {
      const res = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(pipeline)
      });

      const data = await res.json();

      alert(`
Nodes: ${data.num_nodes}
Edges: ${data.num_edges}
Is DAG: ${data.is_dag}
      `);
    } catch (err) {
      console.error(err);
      alert("Backend not running");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: 10 }}>
      <button onClick={submitPipeline}>Submit Pipeline</button>
    </div>
  );
};
