import BaseNode from "./BaseNode";

export const MathNode = ({ id }) => (
  <BaseNode title="Math" inputs={[{ id: "a" }, { id: "b" }]} outputs={[{ id: "sum" }]}>
    <p>Add two numbers</p>
  </BaseNode>
);

export const ApiNode = ({ id }) => (
  <BaseNode title="API Call" outputs={[{ id: "response" }]}>
    <p>Fetch REST API</p>
  </BaseNode>
);

export const DelayNode = ({ id }) => (
  <BaseNode title="Delay">
    <p>Wait node</p>
  </BaseNode>
);

export const LoggerNode = ({ id }) => (
  <BaseNode title="Logger" inputs={[{ id: "log" }]}>
    <p>Console Log</p>
  </BaseNode>
);

export const SwitchNode = ({ id }) => (
  <BaseNode title="Switch" inputs={[{ id: "input" }]} outputs={[{ id: "true" }, { id: "false" }]}>
    <p>Conditional routing</p>
  </BaseNode>
);
