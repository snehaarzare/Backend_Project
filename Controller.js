
let arr = [
  { name: "sneha", age: 30, email: "sneha@example.com" },
  { name: "ankit", age: 23, email: "ankit@example.com" }
];
export const mydata = (req, res) => {
  res.status(200).json(arr);
};