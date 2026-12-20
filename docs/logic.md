## How to write in .md? (lightweight text note)
• Headings: Put # before a line (# Main Title, ## Subheading).
• Bold text: Wrap words in two stars (**important**).
• Bullet points: Start a line with a dash (- step one).
• Code blocks: Wrap code snippets in three backticks (```).

## Logic of the app:
1. grab the input value on click.

`onclick, value = input.value;
input.value = "";`

2. fetch then extract lat, lon, country, name using cityname

3. fetch then weather data using lat, lon, ..

4. grab dom element and update dom element textcontent with the extracted data
