const generatePdf = (req, res) => {
    console.log("pdf generated");
    res.send("PDF generated successfully");
 };

module.exports = generatePdf;
