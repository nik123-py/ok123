export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ output: "Method not allowed" });
  }

  const { query } = req.body;

  const numbers = query.match(/\d+/g);

  if (numbers && numbers.length === 2) {
    const result = parseInt(numbers[0]) + parseInt(numbers[1]);
    return res.status(200).json({
      output: `The sum is ${result}.`
    });
  }

  return res.status(200).json({ output: "Invalid input" });
}
