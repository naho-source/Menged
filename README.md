# Menged · መንገድ

I started Menged to help Ethiopians in DC, Maryland and Virginia find local services in English or Amharic.

## Day 1

I added eight starting resources, a language switch and filters for topic and location. The search checks both languages on the device. Each listing links to its source.

Run `python -m http.server 8000 --directory dist` and visit http://localhost:8000. Edit dist/resources.json to change a listing. The two descriptions are English first and Amharic second.

## Community test

Ask three people individually what they last needed help finding. Let them try the guide on a phone without hints. Record the search terms, missed results and unclear translations without names or personal details. Check provider links and confirm language support before making any promises.

## Day 2

I added three library programs for English conversation in Prince George’s County, DC and Fairfax. I linked to the library calendars so people can find current meeting dates. Search now handles punctuation, accents and both ሥራ and ስራ.

Run the search checks with `node search.test.js`.
