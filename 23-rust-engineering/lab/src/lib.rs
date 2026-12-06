use std::{collections::BTreeMap, error::Error, fmt};

#[derive(Debug, PartialEq, Eq)]
pub struct Stock<'a> {
    pub sku: &'a str,
    pub units: u32,
}

#[derive(Debug, PartialEq, Eq)]
pub enum Issue {
    FieldCount,
    InvalidSku,
    InvalidUnits,
    TotalOverflow,
}

#[derive(Debug, PartialEq, Eq)]
pub struct ParseError {
    pub line: usize,
    pub issue: Issue,
}

impl fmt::Display for ParseError {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(formatter, "baris {}: {:?}", self.line, self.issue)
    }
}

impl Error for ParseError {}

/// Meminjam SKU dan mengonversi kolom angka menjadi u32.
///
/// ~~~
/// use akademi_stok::parse_line;
/// assert_eq!(parse_line("R1,3").unwrap().sku, "R1");
/// ~~~
pub fn parse_line(line: &str) -> Result<Stock<'_>, Issue> {
    let (sku, text) = line.split_once(',').ok_or(Issue::FieldCount)?;
    if text.contains(',') {
        return Err(Issue::FieldCount);
    }
    let sku = sku.trim();
    if sku.is_empty()
        || sku.len() > 16
        || !sku
            .bytes()
            .all(|byte| byte.is_ascii_alphanumeric() || byte == b'-')
    {
        return Err(Issue::InvalidSku);
    }
    let text = text.trim();
    if text.is_empty() || !text.bytes().all(|byte| byte.is_ascii_digit()) {
        return Err(Issue::InvalidUnits);
    }
    let units = text.parse().map_err(|_| Issue::InvalidUnits)?;
    Ok(Stock { sku, units })
}

pub fn summarize(input: &str) -> Result<BTreeMap<&str, u32>, ParseError> {
    let mut totals: BTreeMap<&str, u32> = BTreeMap::new();
    for (index, line) in input.lines().enumerate() {
        if line.trim().is_empty() {
            continue;
        }
        let line_number = index + 1;
        let item = parse_line(line).map_err(|issue| ParseError {
            line: line_number,
            issue,
        })?;
        let total = totals.entry(item.sku).or_default();
        *total = total.checked_add(item.units).ok_or(ParseError {
            line: line_number,
            issue: Issue::TotalOverflow,
        })?;
    }
    Ok(totals)
}

pub fn largest<T: Ord>(values: &[T]) -> Option<&T> {
    values.iter().max()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_borrowed_id_and_number() {
        let input = String::from(" R1, 3 ");
        let item = parse_line(&input).unwrap();
        assert_eq!(
            item,
            Stock {
                sku: "R1",
                units: 3
            }
        );
        assert_eq!(item.sku.as_ptr(), input.as_bytes()[1..].as_ptr());
    }

    #[test]
    fn malformed_data_is_categorized() {
        assert_eq!(parse_line("R1"), Err(Issue::FieldCount));
        assert_eq!(parse_line("R1,1,2"), Err(Issue::FieldCount));
        assert_eq!(parse_line("!,1"), Err(Issue::InvalidSku));
        assert_eq!(parse_line("R1,-1"), Err(Issue::InvalidUnits));
        assert_eq!(parse_line("R1,+1"), Err(Issue::InvalidUnits));
    }

    #[test]
    fn combines_duplicates_and_checks_overflow_with_line_number() {
        let totals = summarize("Z,1\nA,3\nA,4\n").unwrap();
        assert_eq!(totals.into_iter().collect::<Vec<_>>(), [("A", 7), ("Z", 1)]);
        assert!(summarize(" \n").unwrap().is_empty());
        assert_eq!(
            summarize("A,4294967295\n\nA,1"),
            Err(ParseError {
                line: 3,
                issue: Issue::TotalOverflow
            })
        );
    }

    #[test]
    fn finds_largest_without_consuming_input() {
        let values = vec![String::from("Alfa"), String::from("Zulu")];
        assert_eq!(largest(&values).map(String::as_str), Some("Zulu"));
        assert_eq!(largest::<u32>(&[]), None);
    }
}
