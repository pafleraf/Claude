var pR = {
  "fiq-phq9-icaf": ((e) =>
    e.replace(
      /<script\s+src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/jspdf\/[^"]*"\s*><\/script>/i,
      () => `<script>` + nR.replace(/<\/script/gi, `<\\/script`) + `<\/script>`,
    ))(tR),
};
