=== s201
Which one of the following is a valid variable name (i.e., the name will not cause an error when the code is run)?

=== s202
In the following program, which condition must be satisfied for the loop to terminate (i.e., skip Ln 2 and go to Ln 3)?

```python
1  for i in range(2, 4, 1):
2      print(i)
3
```

=== s203
If `a` and `b` are both non-empty lists, which of the following code is **ALWAYS** valid?

=== s204
Given the following code:

```python
1  def do_trick(num1, num2):
2      num2 = num2 + 5
3      return num1
4
5  num1 = 1
6  num2 = 2
7  answer = do_trick(num1, num2)
8  print(answer)
9  print(num2)
```

Which of the following statements is correct?

=== s205
In the following code, after Ln 8 finishes executing, which of the following statements is true?

```python
1  def do_mystery(word, records):
2      word = 'classmate'
3      records[1] = ('lecturer', 5)
4
5  word = 'student'
6  records = [('student', 50), ('teacher', 5), ('TA', 8)]
7
8  do_mystery(word, records)
9
```

=== s206
Which of the following statements is true?

```python
1  def do_something(x, y):
2      x = y + x
3      return x
4
```

=== s207
Given the following code:

```python
1  str1 = input("Enter str1:")
2  str2 = input("Enter str2:")
3  while len(str1) > len(str2) and 'a' not in str1:
4      str1 = input("Enter str1:")
5      str2 = input("Enter str2:")
6
7  print("Bye!")
```

When the execution of the program reaches Ln 7, which of the following statements must be **TRUE**?

=== s208
A function named `compare_numbers()` accepts a string parameter named `two_numbers`, which consists of two sets of digits separated by `'#'` (e.g., `'123#542'` or `'98281#023'`).

The function returns `True` if the following conditions are all satisfied:

- Both numbers consist of only digits.
- The first number is greater than or equal to the second number.

| Call | Should return | Why |
| `compare_numbers('299#280')` | `True` | |
| `compare_numbers('02246#2248')` | `False` | The first number is 2246, which is less than 2248 |
| `compare_numbers('22a#00')` | `False` | The first number contains a non-digit character |
| `compare_numbers('0103#-99')` | `False` | The second number contains `'-'`, which is a non-digit character |

Which of the implementation(s) below of `compare_numbers()` is (are) correct?

**Implementation I**

```python
def check_digits(all_digits):
    DIGITS = '0123456789'

    for i in range(len(all_digits)):
        if all_digits[i] not in DIGITS:
            return False
    return True

def compare_numbers(two_numbers):
    index = two_numbers.find('#')
    str1 = two_numbers[:index:]
    str2 = two_numbers[index + 1::]

    if check_digits(str1+str2):
        return int(str1) >= int(str2)
    else:
        return False
```

**Implementation II**

```python
def check_digits(all_digits):
    DIGITS = '0123456789'
    for ch in all_digits:
        if ch not in DIGITS:
            return False
        else:
            return True

def compare_numbers(two_numbers):
    index = two_numbers.find('#')
    str1 = two_numbers[:index:]
    str2 = two_numbers[index + 1::]

    if check_digits(str1+str2):
        return int(str1) >= int(str2)
    else:
        return False
```

**Implementation III**

```python
def check_digits(all_digits):
    for i in range(len(all_digits)):
        if 0 <= int(all_digits[i]) <= 9:
            return True
        else:
            return False

def compare_numbers(two_numbers):
    index = two_numbers.find('#')
    str1 = two_numbers[:index:]
    str2 = two_numbers[index+1::]

    if check_digits(str1+str2):
        return int(str1) >= int(str2)
    else:
        return False
```

=== q11
You are a researcher studying ancient manuscripts from a forgotten civilization. The manuscripts contain encrypted messages that alternate between lowercase and uppercase letters. To help decode the messages, your task is to standardize them by alternating lowercase and uppercase letters based on their positions.

The task is to write a function `alternate_case` that takes a string `s` and returns a new string where:

- Letters at even positions (starting from 0) are converted to lowercase.
- Letters at odd positions are converted to uppercase.
- Non-letter characters (such as spaces or punctuation marks) are left unchanged.

For example:

- `alternate_case('hello world!')` returns `'hElLo wOrLd!'`
- `alternate_case('python 101!')` returns `'pYtHoN 101!'`
- `alternate_case('')` returns `''`

=== q12
Write a function called `get_products` that takes in two parameters:

- `start` (type: `int`): the initial number.
- `limit` (type: `int`): a positive integer.

This function should generate a list of products of integers in the form `[start * 1, start * 2, start * 3, ...]`. The function should stop when the length of the list is exactly `limit`. The function returns the list of products.

Examples:

- `get_products(1, 3)` returns `[1, 2, 3]`
- `get_products(1, 4)` returns `[1, 2, 3, 4]`
- `get_products(2, 4)` returns `[2, 4, 6, 8]`
- `get_products(-4, 6)` returns `[-4, -8, -12, -16, -20, -24]`

=== q13
FairPrice has asked you to help them with their software implementation. Write a function called `find_price` that takes in two parameters:

- `product` (type: `str`): The name of the product to search for.
- `inventory` (type: `list`): A list of tuples, where each tuple contains:

| Item in the tuple | Meaning |
| `product_name` (`str`) | The name of the product. It is case-sensitive. |
| `price` (`float`) | The regular price of the product. |
| `on_sale` (`bool`) | Whether the product is on sale (`True` or `False`). |

If the product is in the inventory and not on sale, the function should return the full price (type: `float`) of the product. If the product is on sale, the function should apply a **15% discount**. The returned value should be rounded to two decimal places (hint: `round(3.1415, 2)` => `3.14`). If the product is not in the inventory, return `None`.

Suppose the inventory is given as:

```python
inventory = [
    ('apple', 0.99, False),
    ('banana', 0.49, True),
    ('milk', 1.99, False),
    ('dragonfruit', 5.99, True),
    ('unicorn tears', 299.99, True),
    ('space dust', 999.99, True)
]
```

- `find_price('banana', inventory)` should return `0.42` (15% discount on sale price).
- `find_price('milk', inventory)` should return `1.99` (not on sale).
- `find_price('unicorn tears', inventory)` should return `254.99` (15% discount on sale price).
- `find_price('caviar', inventory)` should return `None` (not in inventory).

=== q14
Write a function called `build_a_playlist` which has a parameter:

- `playlist` (type: `list[(str, str, str, int)]`): A list of tuples where each tuple contains the song title, the artist's name, the genre of the song and the release year.

For example:

```python
playlist = [('Yellow', 'Coldplay', 'IndiePop', 2000),
            ('Photograph', 'Ed Sheeran', 'FolkPop', 2014),
            ('Cheer Up', 'Twice', 'K-Pop', 2016),
            ('Enchanted', 'Taylor Swift', 'CountryPop', 2010)]
```

This function will first prompt the user for each detail of a song (title, artist, genre and release year) and append it to `playlist`. Each song's details are to be stored as a tuple. The function will continue to prompt the user until the user enters an empty string (`''`) for the song title. You can assume that the year entered is always an integer.

The function returns the final playlist, which is a list of tuples where each tuple contains the song's details as described above. If the argument is an empty list and the user does not append any song to it, the function should return an empty list.

A sample run of the function:

```text
Title: From the Start
Artist: Laufey
Genre: JazzPop
Release Year: 2023

Title: HOT
Artist: Seventeen
Genre: K-Pop
Release Year: 2022

Title: Espresso
Artist: Sabrina Carpenter
Genre: Funk
Release Year: 2024

Title:
```

Using the `playlist` variable and the sample run above, `build_a_playlist(playlist)` returns:

```python
[('Yellow', 'Coldplay', 'IndiePop', 2000), ('Photograph', 'Ed Sheeran',
'FolkPop', 2014), ('Cheer Up', 'Twice', 'K-Pop', 2016), ('Enchanted',
'Taylor Swift', 'CountryPop', 2010), ('From the Start', 'Laufey',
'JazzPop', 2023), ('HOT', 'Seventeen', 'K-Pop', 2022), ('Espresso',
'Sabrina Carpenter', 'Funk', 2024)]
```

=== q15
**Part A**

Write a function called `invert_actor_dictionary` that accepts a mapping of actors to movies and returns a dictionary that maps movies to actors. It accepts:

- `actor_db` (type: `dict`): a dictionary that maps actors (type: `str`) to a list of movie titles (type: `list[str]`).

The function should return:

- `movie_db` (type: `dict`): a dictionary that maps movie titles (type: `str`) to a list of actors (`list[str]`). The order of actors in each list does not matter.

You may assume that the actors and movie titles are unique. For example:

```python
actor_db = {
  'Christoph Waltz': ['Carnage 2011', 'Sieben Monde 1998'],
  'Lance Henriksen': ['The Nature of the Beast 1995', 'Aliens 1986',
                      'The Terminator 1984'],
  'James Earl Jones': ['Robots 2005', 'Conan the Barbarian 1982',
                       'Clear and Present Danger 1994'],
  'Michael Biehn': ['They Wait 2007', 'The Seventh Sign 1988',
                    'The Terminator 1984'],
  'Arnold Schwarzenegger': ['Terminator: Dark Fate 2019',
                            'Terminator Genisys 2015',
                            'The Terminator 1984',
                            'Conan the Barbarian 1982'],
  'Sandahl Bergman': ['The Singing Detective 2003',
                      'Conan the Barbarian 1982', 'All That Jazz 1979'],
  'Linda Hamilton': ['The Stone Boy 1984', 'Missing in America 2005',
                     'The Terminator 1984']}
```

Example 1:

```python
movie_db = invert_actor_dictionary(actor_db)
print(movie_db['The Terminator 1984'])
```

Prints `['Linda Hamilton', 'Arnold Schwarzenegger', 'Michael Biehn', 'Lance Henriksen']`

Example 2:

```python
movie_db = invert_actor_dictionary(actor_db)
print(movie_db['Conan the Barbarian 1982'])
```

Prints `['Arnold Schwarzenegger', 'James Earl Jones', 'Sandahl Bergman']`

**Part B**

You are given a CSV file from IMDB containing the top 10,000 actors and the films in which they starred. Write a function named `read_actor_db`. It accepts one argument:

- `filename` (type: `str`): The name of a file to read in CSV format.

Note that:

- The file has a header line, which you must use to find the correct field in the CSV file. IMDB may change the order of the columns, and your code should automatically adapt to this.
- You may assume the field names will never change, but new fields may be added.
- You may assume that `","` never appears in any field.
- You may assume that each line in the file is unique.

This function should return one value, `movie_db` (type: `dict`), structured to allow efficient retrieval of all the actors that star in a given movie and year:

- The dictionary key is a tuple: (`movie_title` (type: `str`), `year` (type: `int`))
- The dictionary value lists the actors that starred in the movie: `list[actor (type: str)]`. The order of the list of actors does not matter.

Sample lines from the IMDB 10K Actors Database:

```text
Actor,ActorID,Film,Year,Votes,Rating,FilmID
Samuel L. Jackson,nm0000168,RoboCop,2014,217294,6.1,tt1234721
Arnold Schwarzenegger,nm0000216,Predator,1987,374744,7.8,tt0093773
Arnold Schwarzenegger,nm0000216,The Terminator,1984,803981,8,tt0088247
Arnold Schwarzenegger,nm0000216,Conan the Barbarian,1982,138445,6.9,tt0082198
Peter Weller,nm0000693,RoboCop,1987,235318,7.6,tt0093870
Kurtwood Smith,nm0001748,RoboCop,1987,235318,7.6,tt0093870
Joel Kinnaman,nm1172478,RoboCop,2014,217294,6.1,tt1234721
```

For example, with a CSV file named `samples.csv` containing only these lines, after `movie_db = read_actor_db('samples.csv')`:

```python
movie_title = 'RoboCop'
year = 1987
print(f'The actors in {movie_title} {year} are {movie_db[(movie_title, year)]}')
```

Prints `The actors in RoboCop 1987 are ['Peter Weller', 'Kurtwood Smith']`

With `year = 2014` it prints `The actors in RoboCop 2014 are ['Samuel L. Jackson', 'Joel Kinnaman']`

=== q16
**Part A**

Fill in no more than 4 lines of code below to get the following output:

```text
[[], [4], [5, 4], [6, 5, 4], [7, 6, 5, 4], [8, 7, 6, 5, 4], [9, 8, 7, 6, 5, 4]]
```

```python
res=[]
for i in range(3, 10):
    # add your code below


print(res)
```

**Part B**

Trace the code step-by-step. Write down the final content of `output.txt` after executing `process_data(data)`.

```python
def process_data(data):
    with open("output.txt", "w") as file:
        i = 0
        while i < len(data):
            result = ""
            inner_list = data[i]
            j = 0
            while j < len(inner_list):
                item = inner_list[j]
                if type(item) == str and item.isdigit():
                    result += str(int(item) * 2) + "-"
                elif type(item) == str and item.isalpha() and item.islower():
                    result += item.upper()
                elif type(item) == int and item % 2 == 0:
                    result += str(item // 2)
                j += 1
            i += 1
            file.write(result.rstrip("-") + "\n")

data = [ ["a", "3", 6, "b"], [4, "7", "c", "D", 10], ["e", 8, "5", "F"] ]
process_data(data)
```

Hint:

- `isdigit()` returns `True` if all the characters of a string are digits, otherwise `False`.
- `isalpha()` returns `True` if all the characters of a string are alphabet letters, otherwise `False`.
- `islower()` returns `True` if all the alphabetic characters of a string are in lower case and there is at least one cased character in the string, otherwise `False`.

**Part C**

Implement a function called `get_highest_level_courses` that takes in a parameter:

- `student_courses` (type: `dict`): keys are student names (type: `str`) and values are lists of course codes (type: `str`) that the student has completed. Each course code is a string in the format `'<course><level>'`, where `<course>` is a three-letter course identifier (e.g., `'MAT'` for Math, `'ENG'` for English) and `<level>` is a two-digit number representing the level of the course (higher numbers signify higher levels, e.g., `'01'` for beginner, `'02'` for intermediate, `'03'` for advanced).

The function should return a new dictionary where each key (type: `str`) is a student name, and the value is a list of the highest-level course code (type: `str`) for each unique course identifier they've completed. If `student_courses` is empty, the function returns an empty dictionary.

For example, if `student_courses` is

```python
{'Alice': ['MAT01', 'ENG01', 'ENG02', 'MAT02', 'SCI01'],
 'Bob': ['ENG01', 'ENG02', 'MAT01'],
 'Clara': ['SCI01', 'SCI02', 'SCI03', 'ENG01']}
```

then `get_highest_level_courses(student_courses)` returns

```python
{'Alice': ['MAT02', 'ENG02', 'SCI01'],
 'Bob': ['ENG02', 'MAT01'],
 'Clara': ['SCI03', 'ENG01']}
```

because for Alice, `'MAT02'` is her highest-level Math course, `'ENG02'` is her highest-level English course, and `'SCI01'` is her only Science course. For Bob, `'ENG02'` is his highest-level English course, and `'MAT01'` is his only Math course. For Clara, `'SCI03'` is her highest-level Science course, and `'ENG01'` is her only English course.

Note: A student may complete courses with the same course code but different levels (e.g., `'ENG01'`, `'ENG02'`). Your function **MUST NOT** exceed 10 lines of code, not including the `def` line. You cannot use imports.

=== a16
**Part A** (any one of these solutions)

```python
res=[]
for i in range(3, 10):

    # Solution 1 v1
    # res_i=[]
    # for j in range(i,3,-1):
    #     res_i.append(j)
    # res.append(res_i)

    # Solution 1 v2
    # res_i = [j for j in range(i, 3, -1)]
    # res.append(res_i)

    # Solution 1 v3
    # res.append([*range(i, 3, -1)])

    # Solution 2
    # if res!=[]:
    #     res.append([i]+res[-1])
    # else:
    #     res.append([])

    # Solution 3
    # res.append(list(range(4, i + 1))[::-1])

print(res)
```

**Part B**

```text
A6-3B
214-C5
E410
```

**Part C**

```python
def get_highest_level_courses(student_courses):
    result = {}
    for student, courses in student_courses.items():
        highest = {}
        for course in courses:
            code, level = course[:3], course[3:]
            if code not in highest or int(level)> int(highest[code][3:]):
                highest[code] = course
        result[student] = list(highest.values())
    return result
```

=== q17
`q17.py` below is a buggy implementation of a question based on Q4 of Lab Test 2. Identify and correct **ALL** execution and logic errors (i.e., errors that cause the program to behave incorrectly when executed). One error has been identified for you.

Note: 1 mark will be deducted for every incorrect error that you have identified. The minimum score for this question is 0 marks.

**The ThinkCoin problem**

ThinkCoin is a popular cryptocurrency with a market value of over a trillion dollars. As with physical currency, ThinkCoin coins have distinct values and are interchangeable.

For example, a user (represented by an address) may have several coins of denominations `[5, 5, 1, 2]`. In a transaction that requires a ThinkCoin value of 9, the user must spend coins with value `[5, 5]` and receives change in the form of one coin with value 1. The user will now possess the coins `[1, 1, 2]`.

This problem models a sequence of ThinkCoin transactions. Implement a function called `get_invalid_transactions` in `q17.py`. It accepts one parameter:

- `filename` (type: `str`): A text file containing a set of ThinkCoin transactions.

It returns a list of invalid transaction IDs (type: `list[str]`) in the same order as in the text file. If there are no invalid transactions, the function returns an empty list.

**Text file format**

The file is a simplified representation of how funds move through a cryptocurrency system, from initial mining (coinbase) to various users via transactions. The transactions are ordered: the 1st line represents the 1st transaction and so on. Each transaction has this format:

```text
TX_ID|IN:Address:Amount|...|OUT:Address:Amount|...
```

Example transactions from a text file named `transactions_1.txt`:

```text
TX001|IN:COINBASE:9|OUT:MinerA:9
TX002|IN:COINBASE:11|OUT:MinerB:11
TX003|IN:COINBASE:11|OUT:MinerB:11
TX004|IN:COINBASE:14|OUT:MinerC:14
TX005|IN:COINBASE:7|OUT:MinerD:7
TX006|IN:MinerA:9|OUT:MinerA:1|OUT:Alice:8
TX007|IN:MinerB:11|OUT:MinerB:1|OUT:Bob:10
TX008|IN:MinerA:9|OUT:Isaac:8|OUT:MinerA:1
TX009|IN:MinerC:14|IN:MinerD:7|OUT:Charlie:20|OUT:MinerC:1
TX010|IN:COINBASE:9|OUT:MinerA:9
TX011|IN:Alice:8|IN:Bob:10|OUT:David:12|OUT:Alice:1|OUT:Charlie:5
TX012|IN:Charlie:20|OUT:Eve:15|OUT:Charlie:5
TX013|IN:Charlie:2|OUT:Eve:2
TX014|IN:Eve:2|OUT:Jack:2
TX015|IN:MinerA:1|IN:MinerA:1|IN:Alice:1|OUT:Frank:1|OUT:David:2
```

- `TX_ID` is the transaction ID, a unique string of letters and digits. The order of the transactions is determined by the line sequence in the file, not by the `TX_ID`.
- `IN` represents inputs (sources of funds). `OUT` represents outputs (recipients of funds), which only appear after all inputs. Each transaction has at least one input and one output.
- `Amount` is the value of a ThinkCoin coin. It is always a positive integer.
- `Address` is a unique non-empty string identifying a particular ThinkCoin user from whom coins are withdrawn (`IN`) or to whom coins are deposited (`OUT`).
- For each transaction, the total input amount is always equal to the total output amount.
- If the address is `COINBASE` (for example in TX001), the transaction is a coinbase transaction. It introduces new coins into circulation. Coinbase transactions have only one input, `IN:COINBASE`, and only one output. They are always valid.
- Coins received by an address are distinct from other coins received at that address. For example, after TX003, MinerB has two different coins with value 11 each (from TX002 and TX003).
- Coins received by an address that have equal value can be used interchangeably. For example, Charlie obtains two coins of value 5 from TX011 and TX012.
- Coins must be spent (`IN`) completely in a transaction. For example, in TX007, MinerB spends one coin with value 11, receives a new coin with value 1 as change, and a coin of value 10 goes to Bob. After TX007, MinerB has two coins with values 1 and 11.
- All strings in the file are case-sensitive. There are no spaces between the characters in each line. The keywords `COINBASE`, `IN` and `OUT` are not used for any other purpose.

All transactions are valid unless they violate this rule: **an address cannot spend coins (`IN`) it does not possess**, with the sole exception of `COINBASE`, which can create new coins. Invalid transactions are not processed.

- After TX001, MinerA has one coin with value 9, which is then used in TX006. Both are valid.
- TX008 is invalid as MinerA has only 1 coin with value 1 after TX006, so TX008 was not processed.
- TX013 is invalid as Charlie possesses only two coins of value 5 each. Charlie cannot spend a coin of value 2.
- TX014 is also invalid as Eve does not possess a coin of value 2, since TX013 was not processed.
- TX015 is invalid as MinerA possesses just one coin with value 1, and this transaction requires two.

`get_invalid_transactions('transactions_1.txt')` should therefore return `['TX008', 'TX013', 'TX014', 'TX015']`.

**The buggy program**

```python
     # q17.py

     # Line 000 contains an example of an error which has been identified
     # for you already on eLearn.
     # Start spotting errors from Line 001 onwards.

000  define get_invalid_transactions (filename):
001      '''
002      This function reads a text file containing a set of ThinkCoin
003      transactions and returns a list of invalid transactions.
004
005      Parameter:
006          filename (type: str): A text file containing a set of ThinkCoin
007          transactions.
008
009      Returns:
010          A list of invalid transaction IDs (type: list[str]) in the same
011          order as in the text file. See above for the definitions of
012          valid/invalid transactions. If there are no invalid transactions,
013          the function returns an empty list.
014      '''
015
016      invalid_transactions = []
017      miner_unspent_dict = {}
018
019      with open(filename, 'r') as my_file:
020          for line in my_file:
021              line = line.rstrip('\n')
022              line_list = line.split('|')
023              trans_id = line_list[0]
024
025              if 'COINBASE' in line:
026                  out = line_list[2]
027                  out_list = out.split('Miner')
028                  out_data_str = out_list[1]
029                  final_list = out_data_str.split(':')
030                  miner = 'Miner' + final_list[0]
031                  value = int(final_list[1])
032                  if miner not in miner_unspent_dict:
033                      miner_unspent_dict[miner] = {value:1}
034                  else:
035                      miner_value_dict = miner_unspent_dict[miner]
036                      if value not in miner_value_dict:
037                          miner_value_dict[value] = 1
038                      else:
039                          miner_value_dict[value] += 1
040              else:
041
042                  if not is_valid_transaction(miner_unspent_dict, line_list):
043                      invalid_transactions.append(trans_id)
044
045      return invalid_transactions
046
047  def is_valid_transaction(miner_unspent_dict, line_list):
048      # line_list is a list of strings capturing the IN and OUT transactions
049      # as built in the get_invalid_transactions() function.
050
051      tot_in = 0
052      tot_out = 0
053      transaction_in_dict = {}
054      transaction_out_dict = {}
055      for item in line_list:
056          item_list = item.split(':')
057          miner = item_list[1]
058          amount = item_list[2]
059          if 'IN' in item:
060              tot_in += amount
061              if miner not in transaction_in_dict:
062                  transaction_in_dict[miner] = 1
063              else:
064                  miner_amount_in_dict = transaction_in_dict[miner]
065                  if amount not in miner_amount_in_dict:
066                      miner_amount_in_dict[amount] = 1
067                  else:
068                      miner_amount_in_dict[amount] += 1
069
070          if 'OUT' in item:
071              tot_out += amount
072              if miner not in transaction_out_dict:
073                  transaction_out_dict[miner] = {amount:1}
074              else:
075                  miner_amount_out_dict = transaction_out_dict[miner]
076                  if amount not in miner_amount_out_dict:
077                      miner_amount_out_dict[amount] = 1
078                  else:
079                      miner_amount_out_dict[amount] += 1
080
081      # verification 1
082      if tot_in != tot_out:
083          return False
084
085      # verification 2
086      for miner in transaction_in_dict:
087          if miner not in miner_unspent_dict:
088              return False
089
090          miner_amount_in_dict = transaction_in_dict[miner]
091          miner_amount_unspent_dict = miner_unspent_dict[miner]
092
093          for amount in miner_amount_in_dict:
094              if amount not in miner_amount_unspent_dict:
095                  return False
096
097              num_coins_to_be_spent = miner_amount_in_dict[amount]
098              num_coins_that_can_be_spent = miner_amount_unspent_dict[amount]
099              if num_coins_to_be_spent > num_coins_that_can_be_spent:
100                  return False
101
102      # No rule is violated
103      update_valid_transaction(miner_unspent_dict, transaction_in_dict,
104           transaction_out_dict)
105      return True
106
107
108  def update_valid_transaction(miner_unspent_dict, transaction_in_dict,
109           transaction_out_dict):
110
111      for miner in transaction_in_dict:
112          miner_amount_in_dict = transaction_in_dict[miner]
113
114          for amount in miner_amount_in_dict:
115              num_coins = miner_amount_in_dict[amount]
116              miner_amount_unspent_dict = miner_unspent_dict[miner]
117              miner_amount_unspent_dict[amount] -= num_coins
118              if miner_amount_unspent_dict[amount] == 0:
119                  # the pop method removes the key from the dictionary
120                  # (and the related value)
121                  miner_amount_unspent_dict.pop(amount)
122
123      for miner in transaction_out_dict:
124          miner_amount_out_dict = transaction_out_dict[miner]
125
126          for amount in miner_amount_out_dict:
127              num_coins = miner_amount_out_dict[amount]
128              if miner not in miner_unspent_dict:
129                  miner_unspent_dict[miner] = [num_coins]
130              else:
131                  miner_amount_unspent_dict = miner_unspent_dict[miner]
132                  if amount not in miner_amount_unspent_dict:
133                      miner_amount_unspent_dict[amount] = num_coins
134                  else:
135                      miner_amount_unspent_dict[amount] += num_coins
136
137      final_miner_unspent_dict = {}
138      for key in miner_unspent_dict:
139          if miner_unspent_dict[key] != {}:
140              final_miner_unspent_dict[key] = miner_unspent_dict[key]
141
142      miner_unspent_dict = final_miner_unspent_dict
```

=== a17
| Error | Line | Action | Correction |
| #1 | 041 | insert | `line_list = line_list[1:]` |
| #2 | 058 | modify | `amount = int(item_list[2])` |
| #3 | 062 | modify | `transaction_in_dict[miner] = {amount:1}` |
| #4 | 129 | modify | `miner_unspent_dict[miner] = {amount:num_coins}` |

=== q18
This question is a continuation of Q17. Implement a function called `get_direct_transfers`. It accepts:

- A transaction (type: `str`) which is a ThinkCoin transaction as described in Q17, with several additional constraints defined below. The transaction is assumed to be always valid.

Some example transactions are shown below. They are not related to each other: each line is a separate, valid transaction. The function processes a single transaction.

```text
TX001|IN:MinerC:7|IN:MinerD:8|OUT:Charlie:12|OUT:MinerD:2|OUT:MinerC:1
TX002|IN:MinerA:10|OUT:Alice:8|OUT:MinerA:2
TX003|IN:MinerA:14|OUT:MinerC:14
TX004|IN:Alice:8|OUT:Bob:2|OUT:David:4|OUT:Jane:1|OUT:Alice:1
TX005|IN:Cris:15|IN:Eve:14|OUT:Ann:10|OUT:Jane:12|OUT:Cris:4|OUT:Eve:3
```

Additional constraints for each transaction, only applicable for Q18:

- There is at least one output address which is not an input address in the transaction.
- Any change returned to an address is always smaller than the input coin value for that address. For example, in TX001, MinerC spends one coin with value 7, and MinerD spends another with value 8. Charlie receives one coin with value 12, while MinerC and MinerD receive new coins with value 1 and 2 as change.
- There is no repetition of addresses in the inputs, or in the outputs. So inputs such as `IN:MinerA:2|IN:MinerA:3`, or outputs such as `OUT:MinerA:2|OUT:MinerA:4`, will never be present.

The function returns a list (type: `list[(str, str, int)]`) of all direct transfers of coin values between pairs of different addresses, as tuples `(sender, receiver, amount)`. The sender must be different from the receiver. The amount is a positive integer. The order of tuples must follow the order of addresses in the transaction. If no direct transfers can be determined, the function returns an empty list.

To identify direct transfers, we only consider the following cases.

**One input and one output, apart from change**

- `get_direct_transfers('TX002|IN:MinerA:10|OUT:Alice:8|OUT:MinerA:2')` returns `[('MinerA', 'Alice', 8)]`: Alice receives a coin of value 8 from MinerA, and MinerA receives a coin of value 2 back as change.
- TX003 has no change output, so `get_direct_transfers('TX003|IN:MinerA:14|OUT:MinerC:14')` returns `[('MinerA', 'MinerC', 14)]`.

**Multiple inputs and only one output, apart from change**

- `get_direct_transfers('TX001|IN:MinerC:7|IN:MinerD:8|OUT:Charlie:12|OUT:MinerD:2|OUT:MinerC:1')` returns `[('MinerC', 'Charlie', 6), ('MinerD', 'Charlie', 6)]`. Charlie receives two amounts of 6, worked out from the change of 2 for MinerD and 1 for MinerC. MinerC appears first in the transaction, so it comes first.

**One input and multiple outputs**

- `get_direct_transfers('TX004|IN:Alice:8|OUT:Bob:2|OUT:David:4|OUT:Jane:1|OUT:Alice:1')` returns `[('Alice', 'Bob', 2), ('Alice', 'David', 4), ('Alice', 'Jane', 1)]`.

**All other cases return an empty list**

- `get_direct_transfers('TX005|IN:Cris:15|IN:Eve:14|OUT:Ann:10|OUT:Jane:12|OUT:Cris:4|OUT:Eve:3')` returns `[]`, as there is more than one distinct input and more than one distinct output, apart from change.

=== a18
```python
# Solution
def get_direct_transfers(transaction):
    direct_transfers = []
    # parse the valid transaction
    parts = transaction.split('|')
    inputs = [(p[3:].split(':')[0], int(p[3:].split(':')[1])) for p in parts
              if p.startswith('IN')]
    outputs = [(p[4:].split(':')[0], int(p[4:].split(':')[1])) for p in parts
               if p.startswith('OUT')]

    filtered_inputs = []
    change_outputs = []
    for input in inputs:
        in_address, in_amount = input
        has_change = False
        for output in outputs:
            out_address, out_amount = output
            if in_address == out_address:
                filtered_inputs.append((in_address, in_amount - out_amount))
                change_outputs.append(output)
                has_change = True
                break # only 1 output for each address
        if not has_change:
            filtered_inputs.append(input)

    filtered_outputs = []
    for output in outputs:
        if output not in change_outputs:
            filtered_outputs.append(output)
    # case 1: 1 input and 1 output
    if len(filtered_inputs) == 1 and len(filtered_outputs) == 1:
        direct_transfers.append((filtered_inputs[0][0],
                                 filtered_outputs[0][0], filtered_inputs[0][1]))

    # case 2: multiple inputs, 1 output
    if len(filtered_inputs) > 1 and len(filtered_outputs) == 1:
        for input in filtered_inputs:
            direct_transfers.append((input[0], filtered_outputs[0][0], input[1]))

    # case 3: multiple outputs, 1 input
    if len(filtered_inputs) == 1 and len(filtered_outputs) > 1:
        for output in filtered_outputs:
            direct_transfers.append((filtered_inputs[0][0], output[0], output[1]))

    # other: return []
    return direct_transfers
```

=== q111
In `q1.py`, write a function called `print_digits()` that takes in a parameter called `text` of type `str`. The function does the following:

- For every digit character (`'0'` - `'9'`) in `text`, it prints out the digit character as it is.
- For every non-digit character (e.g., `'a'` or `'$'`) in `text`, it prints out a hash character (i.e., `'#'`).

For example, given the following script (`q1_test.py`):

```python
import q1

print('--')
q1.print_digits('12a4eu$')
q1.print_digits('')
q1.print_digits('#90=')
print('--')
```

Running the script gives the following output:

```text
C:\exam>python q1_test.py
--
12#4###

#90#
--
```

=== q112
In `q2.py`, write a function called `count_decimal_places()` that takes in a parameter called `num_value` of type `str`. `num_value` is a string that contains a valid whole number (e.g., `"3"` or `"-10"`) or a valid decimal number (e.g., `"-5.14"` or `"9.64"`).

The function returns the number of decimal places in `num_value` (i.e., the number of digits to the right of the decimal point). When `num_value` contains a whole number, the function returns 0.

For example, given the following script (`q2_test.py`):

```python
import q2

print(q2.count_decimal_places('100'))
print(q2.count_decimal_places('11.1234'))
print(q2.count_decimal_places('3.0'))
print(q2.count_decimal_places('3.12345678908'))
print(q2.count_decimal_places('3.'))
```

Running the script gives the following output:

```text
C:\exam>python q2_test.py
0
4
1
11
0
```

=== q113
**Part A**

Implement a function called `fraction_compare()`. It takes in two parameters:

- `fraction_1` (type: `tuple`): A tuple `(a, b)` where `a` is the numerator and `b` is the denominator.
- `fraction_2` (type: `tuple`): A tuple `(c, d)` where `c` is the numerator and `d` is the denominator.

For example, the fraction 3/4 can be represented by `(-3, -4)`, `(6, 8)`, `(-6, -8)`, etc. The fraction -3/4 can be represented by `(-3, 4)`, `(-6, 8)`, `(6, -8)`, etc.

You can assume that `a`, `b`, `c` and `d` are all integers, and `b` and `d` are not 0.

The function returns an `int` value of 1, -1 or 0 based on `result = a/b - c/d = (ad - bc) / bd`:

| Condition | Return (`int`) |
| result > 0 | `1` |
| result < 0 | `-1` |
| result is zero | `0` |

Note:

- Your code is **NOT** allowed to create any float values. E.g., computing `a/b` or `(a * d - b * c) / (b * d)` gives a float, and this is not allowed.
- You are **NOT** allowed to use the `fractions` library.

For example, given the following script (`q3a_test.py`):

```python
import q3

print(q3.fraction_compare((3, 4), (1, 2)))    # 3/4 > 1/2
print(q3.fraction_compare((1, 4), (6, 7)))    # 1/4 < 6/7
print(q3.fraction_compare((1, 6), (1, 6)))    # same value
print(q3.fraction_compare((-3, 4), (-1, 2)))  # -3/4 < -1/2
print(q3.fraction_compare((1, -2), (-9, 4)))  # -1/2 > -9/4
```

Running the script gives the following output:

```text
C:\exam>python q3a_test.py
1
-1
0
-1
1
```

**Part B**

Implement a function called `get_largest_fraction()`. It takes in a single parameter:

- `fractions` (type: `list`): a list of tuples, each in the form `(a, b)` where `a` is the numerator and `b` is the denominator.

You can assume that both `a` and `b` are integers and `b` is not 0. The function returns the largest fraction in the list. If the list is empty, it returns an empty list.

Note: You **MUST** use the function that you have defined in Part (A) to help you solve this problem.

For example, given the following script (`q3b_test.py`):

```python
import q3

print(q3.get_largest_fraction([(1, 4), (1, 2), (7, 8), (3, 4)]))
print(q3.get_largest_fraction([(1, 4)]))
print(q3.get_largest_fraction([]))
```

Running the script gives the following output:

```text
C:\exam>python q3b_test.py
(7, 8)
(1, 4)
[]
```

=== q114
**Part A**

Define a function called `is_compatible()`. It takes in the following parameters:

- `donor` (type: `str`): The blood type of the person donating blood. You can assume a valid blood type (e.g. `'A+'`) is used.
- `recipient` (type: `str`): The blood type of the person receiving the blood donation. You can assume a valid blood type is used.

The function returns `True` if the donor's blood type is compatible with the recipient's. Otherwise, it returns `False`. The compatibility table:

| Recipient's blood type | Compatible donor blood types |
| AB+ | O-, O+, B-, B+, A-, A+, AB-, AB+ |
| AB- | O-, B-, A-, AB- |
| A+ | O-, O+, A-, A+ |
| A- | O-, A- |
| B+ | O-, O+, B-, B+ |
| B- | O-, B- |
| O+ | O-, O+ |
| O- | O- |

For example:

- `is_compatible('A+', 'AB+')` should return `True`
- `is_compatible('A+', 'A+')` should return `True`
- `is_compatible('A+', 'AB-')` should return `False`

Note: To be awarded any marks, you

- **MUST** use the dictionary data type
- **MUST NOT** use any form of conditionals (e.g. if-else, if-elif, if-elif-else)
- **MUST NOT** use list comprehension (e.g., `[(a - 1) for a in num_list]`)

**Part B**

Define a function called `get_donors()`. It takes in two parameters:

- `willing_donors` (type: `list`): A list of tuples. Each tuple represents a person who is willing to donate blood, in the form `(donor_name, donor_blood_type)`. You can assume a valid blood type is used.
- `recipient` (type: `str`): The blood type of the person receiving the blood donation.

The function returns a list of the willing donors whose blood types are compatible with the recipient's blood type.

Note: You **MUST** use the function that you have defined in Part (A) to help you solve this problem.

For example, given the following script (`q4b_test.py`):

```python
import q4

donor_list = [('apple','A+'), ('orange', 'O+'), ('pear', 'AB-')]
print(q4.get_donors(donor_list, 'A+'))
print('----')

donor_list = [('apple','A+'), ('orange', 'A-'), ('pear', 'AB-')]
print(q4.get_donors(donor_list, 'O+'))
print('----')

print(q4.get_donors([], 'A+'))
```

Running the script gives the following output:

```text
C:\exam>python q4b_test.py
[('apple', 'A+'), ('orange', 'O+')]
----
[]
----
[]
```

=== q115
Examine the following program and list the output when it runs.

- Write `error` if you think the code will crash (i.e., raise an error) during execution. You should still list the output up to the point of the execution error.
- Write `nothing` if you think the code will not produce any output.

```python
def do_something(my_list):
    print(my_list[len(my_list) // 2])
    my_list[len(my_list) - 1] = 'golden'
    if len(my_list) > 4:
        return True
    return False

my_list = ['blue', 'white', 'red']
index = 1
while my_list[index] != 'golden':
    if index < 3:
        print(my_list[0])
        my_list = my_list[index:]
        my_list.append('cyan')
        my_list.append('pink')
    elif do_something(my_list):
        print(my_list[1])
    else:
        my_list = my_list + ['yellow', 'orange']
        print(my_list[index + 1])
    index += 1
print(index)
```

=== q116
Implement a function called `get_social_people(meetups, m, n)`. It takes in the following parameters:

- `meetups` (type: `list`): a list of tuples `(person1, person2, date)`, representing a meetup between `person1` and `person2` on a given date. `person1` and `person2` are strings. `date` is a negative integer representing the date of the meetup relative to the current date. E.g., if `date` is -3 and today is Nov 20, they met on Nov 17.
- `m`: a positive integer.
- `n`: another positive integer.

The function returns the list of people who have met **at least `m` different people** in the past `n` days (i.e., the meetup date is -1, -2, ..., or -n).

Assumptions about the tuples in `meetups`:

- Each tuple contains two different names, so you will not have anything like `('eric', 'eric', -3)`.
- The order of the two people does not matter. E.g., `('joe', 'eric', -1)` is the same as `('eric', 'joe', -1)`.
- The same pair may have met more than once on different days, e.g. both `('jack', 'eric', -4)` and `('eric', 'jack', -3)`.
- The same pair may also have met more than once on the same day.
- The tuples are **NOT** sorted in any chronological order.

For example, take this list:

```python
[('joe','eric',-1), ('joe','eric',-2), ('tim','eric',-2),
 ('eric','jack',-3), ('jack','george',-7), ('jack','cindy',-2),
 ('jack','eric',-4)]
```

| Who met | When |
| Joe and Eric | 1 day ago and 2 days ago |
| Tim and Eric | 2 days ago |
| Eric and Jack | 3 days ago, and also 4 days ago |
| Jack and George | 7 days ago |
| Jack and Cindy | 2 days ago |

**Example 1:** `get_social_people(that_list, 2, 3)` returns either `['eric', 'jack']` or `['jack', 'eric']`. Only Eric and Jack each met at least 2 different friends in the past 3 days (Eric met Joe, Tim and Jack; Jack met Eric and Cindy). Joe met Eric twice, but that counts as only 1 friend.

**Example 2:** If the list also contains `('eric','joe',-1)`, then with `m = 3, n = 5` the function returns `['eric']`, because only Eric met at least 3 different friends (Joe, Tim and Jack) in the past 5 days.

**Example 3:** With the same list and `m = 3, n = 1` it returns `[]`, because nobody met at least 3 different friends in the past 1 day.

=== q117
`q7.py` below is a buggy implementation. Identify and correct **ALL** execution and logic errors (i.e., errors that cause the program to behave incorrectly when executed). An error has been identified for you (line 3).

Note: 1 mark will be deducted for every incorrect error that you have identified. The minimum score for this question is 0 marks.

**The description**

Implement a function `trace_contacts_2()` that takes in 4 parameters:

- `patient` (type: `str`): the name of a person who just starts to develop symptoms on the current day.
- `history` (type: `list`): a list of tuples that stores the meeting history of people in the community. Each tuple contains `p1` (a person's name), `p2` (another person's name, always different from `p1`) and `day` (a negative integer, the day of the meeting relative to the current day). For example, `("Jason", "Gideon", -3)` means Jason met Gideon three days ago.
- `m` (type: `int`): a positive integer, how many days a person is infectious but asymptomatic.
- `n` (type: `int`): a positive integer, how many days it takes for a person to develop symptoms from the day they catch the virus. You can assume that `n > m`.

The function returns a list of the names of those people who have caught the virus either directly or indirectly from `patient`, without duplicates.

- The same pair of people could meet on different dates, e.g. `('A', 'B', -3)` and `('A', 'B', -2)` may both appear.
- All dates in `history` are with respect to the original patient's Day 0.
- The original patient could appear anywhere in the history (not necessarily in the first tuple).
- The tuples are not necessarily chronologically ordered.

**Example 1** (`m` is 5 and `n` is 7)

```python
history = [("Jason", "Gideon", -3),
           ("Zac", "Yacob", -3),
           ("Gideon", "Brian", -1),
           ("Cindy", "Gideon", -2),
           ("Darren", "Jason", -5),
           ("Jason", "Vivian", -6)]
```

`trace_contacts_2("Jason", history, 5, 7)` should return `["Gideon", "Brian", "Darren"]` (in any order). Gideon and Darren both met Jason during Jason's infectious period (5 days ago to 1 day ago), and Brian met Gideon during Gideon's infectious period (which started 1 day ago). Jason's timeline:

| Day | Jason's state | What happened |
| -7 | Catches the virus | |
| -6 | Not yet infectious | Jason met Vivian. |
| -5 | Infectious | Jason met Darren. Darren caught the virus. |
| -4 | Infectious | |
| -3 | Infectious | Jason met Gideon. Gideon caught the virus. |
| -2 | Infectious | Gideon met Cindy, but Gideon was NOT infectious. |
| -1 | Infectious | Gideon met Brian. Gideon was infectious. Brian caught the virus. |
| Day 0 | Develops symptoms and stops meeting people | |

**Example 2**

```python
history = [("B", "A", -5),
           ("C", "A", -1),
           ("B", "C", -2)]
```

`trace_contacts_2("A", history, 5, 7)` should return `["B", "C"]` or `["C", "B"]`. C is listed only once, although C met both B during B's infectious period and A during A's.

**The buggy program**

```python
1    # q7.py
2    # spot your errors from this point onwards
     # def generate_timeline(history, n)  # mistake 1 (given)
3    define generate_timeline(history, n):
4        '''
5        This function generates a timeline of all the meetups.
6
7        Parameters:
8            history (type: list):
9                    A list of tuples that stores the meeting history.
10                   Each tuple contains three elements:
11                   1. p1 (type: str): a person's name
12                   2. p2 (type: str): another person's name (always different from p1)
13                   3. day (type: int): a negative integer indicating the
14                           day of the meeting relative to the current day
15                           (which is the day when the patient develops symptoms)
16
17           n (type: int): A positive integer indicating how many days it takes for a person
18                   to develop symptoms from the day when he catches the virus.
19
20
21
22       Returns:
23           A new list of lists that stores the meeting history in chronological order
24           from the day when the patient catches the virus (which is n days before the
25           current day) to 1 day before the current day.
26
27           For example, if history contains
28               [
29                   ("Z", "X", -4),
30                   ("D", "F", -1),
31                   ("C", "D", -3),
32                   ("A", "C", -5),
33                   ("B", "A", -5),
34                   ("A", "X", -4),
35                   ("E", "D", -2),
36                   ("X", "A", -6),
37                   ("Y", "A", -6)
38               ]
39
40           and n is 7, this function returns the following list:
41
42               [   [],                         # day on which patient got infected (n days ago).
43                   [('X', 'A'), ('Y', 'A')],  # 1 day after patient got infected (n-1 days ago).
44                   [('A', 'C'), ('B', 'A')],  # 2 day after patient got infected.
45                   [('Z', 'X'), ('A', 'X')],  # 3 day after patient got infected.
46                   [('C', 'D')],              # 4 day after patient got infected.
47                   [('E', 'D')],              # 5 day after patient got infected.
48                   [('D', 'F')]               # 6 day after patient got infected.
49               ]
50
51       '''
52
53
54
55
56
57
58
59
60       timeline = []    # the list to be returned
61
62
63       one_day = []
64
65
66       for i in range(n):
67
68
69           timeline.append(one_day)
70
71
72       for meetup in history:
73
74
75           p1 = meetup[0]
76           p2 = meetup[1]
77           index = meetup[2]
78
79
80           if index >= -n:
81
82
83               timeline[index] += (p1, p2)
84
85
86       return timeline
87
88
89
90   def get_infected_people(timeline, target, start_day, inactive_interval):
91       '''
92       This function returns the list of people who are directly
93       infected by target (who is an infectious person).
94
95       Parameters:
96           timeline (type: list):
97                   A list of lists that stores the meeting history in chronological order
98                   from the day when the original patient catches the virus to 1 day before
99                   the current date. It is the list returned by the function
100                  generate_timeline().
101
102          target (type: str): The name of a person who has been infected (who may or may not
103                  be the original patient).
104
105          start_day (type: int): The first infectious day of target, relative to the day when
106                  the original patient got infected.
107
108          inactive_interval (type: int): How many days the virus will be dormant before
109                  it becomes infectious.
110
111      Returns:
112          A new list of tuples that stores people directly infected by target, and the
113          first infectious days of these people.
114
115          For example, if timeline contains
116              [   [],                         # day on which patient got infected.
117                  [('X', 'A'), ('Y', 'A')],   # 1 day after patient got infected.
118                  [('A', 'C'), ('B', 'A')],   # 2 day after patient got infected.
119                  [('Z', 'X'), ('A', 'X')],   # 3 day after patient got infected.
120                  [('C', 'D')],               # 4 day after patient got infected.
121                  [('E', 'D')],               # 5 day after patient got infected.
122                  [('D', 'F')]                # 6 day after patient got infected.
123              ]
124
125          and if target is 'A',
126          start day is 2 (meaning that 'A' becomes infectious 2 days after the original
127          patient got infected),
128          inactive_interval is 3,
129          then this function will return:
130               [('C', 5), ('B', 5), ('X', 6)]
131
132          For example, ('C', 5) is in the returned list because 'C' met up with 'A' when
133          'A' is infectious, and 'C' will start to be infectious 3 days after 'C' met 'A',
134          which is 5 days after the original patient got infected.
135
136      '''
137
138      result = []
139
140
141      for day in range(start_day, len(timeline)):
142
143
144          meetups = timeline[day]
145
146
147          for a_meetup in meetups:
148
149
150              p1 = a_meetup[0]
151              p2 = a_meetup[1]
152
153
154              if p1 == target:
155
156
157                  result.append((p2, day - inactive_interval))
158
159
160              elif p2 == target:
161
162
163                  result.append((p1, day - inactive_interval))
164
165
166
167      return result
168
169
170
171
172
173
174
175
176
177
178
179
180
181  def trace_contacts_2(patient, history, m, n):
182
183
184      timeline = generate_timeline(history, n)
185
186
187      # the number of days where the virus remains dormant
188      inactive_interval = n - m
189
190
191      to_contact_list = [(patient, inactive_interval)]
192
193
194      result = []
195
196
197      for one_contact in to_contact_list:
198
199
200          name = one_contact[0]
201
202
203          start_day = one_contact[1]
204
205
206          if name not in result:
207
208
209              result.append(name)
210
211
212
213              to_contact_list = get_infected_people(timeline, name, start_day,
214                      inactive_interval)
215
216
217
218
219      return result
220
```

=== a117
| Ln | Error | Correction |
| 3 | `define` is not a Python keyword (given as the example). | `def generate_timeline(history, n):` |
| 63 / 69 | The SAME list `one_day` is appended n times, so every day in `timeline` is the same list object: adding a meetup to one day adds it to all days. | `timeline.append([])` (new empty list each time; delete Ln 63) |
| 83 | `+=` with a tuple adds `p1` and `p2` as two separate items, instead of adding one `(p1, p2)` tuple. | `timeline[index].append((p1, p2))` |
| 157 | The person met becomes infectious `inactive_interval` days AFTER the meeting, not before. | `result.append((p2, day + inactive_interval))` |
| 163 | Same mistake as Ln 157. | `result.append((p1, day + inactive_interval))` |
| 213 | Assigning replaces the list, so the for loop (still on the old list) never visits the new contacts. They must be added to the list being looped over. | `to_contact_list += get_infected_people(timeline, name, start_day, inactive_interval)` |
| 219 | `result` still contains the original patient, but the returned list should only contain people who caught the virus from the patient. | `return result[1:]` |

**Lines that are NOT errors** (do not mark them, since wrong answers lose marks): Ln 80 and the negative index in `timeline[index]` on Ln 83 are fine, because day -1 is `timeline[-1]` (the last day) and day -n is `timeline[-n]` (index 0). Ln 141 starting at `start_day` and Ln 191 starting the patient at `inactive_interval` are also correct.

With these fixes, `trace_contacts_2("Jason", history, 5, 7)` returns Gideon, Brian and Darren; the second example returns `["B", "C"]`; and `generate_timeline` / `get_infected_people` reproduce the docstring examples exactly (e.g. `[('C', 5), ('B', 5), ('X', 6)]`).

=== q211
**(A)** Convert the following for loop to a while loop.

```python
word = 'long string'
for ch in word:
    print(ch)
```

**(B)** Convert the following for loop to a while loop.

```python
for i in range(100, -1, -2):
    print(i)
```

**(C)** Write the condition that terminates the following while loop (assuming all variables have been defined). Your answer must not contain the word `not`; in other words, the condition must be fully simplified using De Morgan's Law.

```python
# variable initialization omitted

while count < target or some_found == True and count < 100 or all_found == False:
    # some loop body code omitted
    count += 1
```

=== a211
**(A)** for loop over a string to while loop

```python
word='long string'  # the string to loop through
i=0  # start at the first index
while i<len(word):  # keep going until the last index
    print(word[i])  # print the character at index i
    i+=1  # move to the next index
```

**(B)** `range(100, -1, -2)` to while loop

```python
i=100  # start value of the range
while i>-1:  # stop value is -1 (exclusive), so loop while i > -1 (same as i >= 0)
    print(i)  # print the current value
    i-=2  # step of -2
```

**(C)** Termination condition

Python evaluates **and** before **or**, so the loop condition is `count < target or (some_found == True and count < 100) or all_found == False`. The loop terminates when this is False, i.e. NOT of the whole thing.

Apply De Morgan's Law: `not(A or B or C) = not A and not B and not C`, and `not(X and Y) = not X or not Y`:

```python
count>=target and (some_found==False or count>=100) and all_found==True
```

The brackets around the middle part are required: without them, **and** would bind tighter and change the meaning. (Equivalent: `some_found != True` / `all_found != False`.)

=== q212
`q2.py` is a buggy implementation of a program. Identify and correct **ALL** execution and logic errors (i.e., errors that cause the program to behave incorrectly when executed). An error has been identified for you as an example in `AnswerSheet.txt`.

The write-up: write a program called `q2.py` that prompts the user for three `int` values, x, y and z (assume correct `int` inputs are given). The program then computes x raised to the power of y, and then raised to the power of z, and displays the result as in the sample below.

A sample run (2, 3 and 2 are the user inputs):

```text
C:\exam>python q2.py
Enter x:2
Enter y:3
Enter z:2

Based on the values of 2, 3, and 2, for x, y, and z, respectively, the
result is 64.

C:\exam>
```

```python
1  # q2.py
2
3  x = input('Enter x:')
4  y = input('Enter y:')
5
6  result = x ** y ** z
7
8  print('Based on the values of', x, y, 'and', z, ', for x, y, and z, respectively, the result is', result, '.')
9
```

=== a212
| Ln | Error | Correction |
| 3 | `input()` returns a str, so `x ** y` fails (TypeError). | `x=int(input('Enter x:'))` |
| 4 | Same problem for y. | `y=int(input('Enter y:'))` |
| 4-5 | z is never read in: NameError on Ln 6. | add `z=int(input('Enter z:'))` |
| 6 | `**` is right-associative: `x ** y ** z = x ** (y ** z)` = 2 ** 9 = 512, not 64. | `result=(x**y)**z` |
| 8 | Output format is wrong (prints "2 3 and 2 , ... is 64 .": missing commas, extra spaces). | `print('Based on the values of', str(x)+',', str(y)+', and', str(z)+', for x, y, and z, respectively, the result is', str(result)+'.')` |

One of these is given as the worked example in `AnswerSheet.txt`. Corrected program:

```python
# q2.py
x=int(input('Enter x:'))  # read x and convert to int
y=int(input('Enter y:'))  # read y and convert to int
z=int(input('Enter z:'))  # read z (missing in the buggy version)
print()  # blank line, as in the sample run
result=(x**y)**z  # brackets force (x^y)^z instead of x^(y^z)
print('Based on the values of', str(x)+',', str(y)+', and', str(z)+',',  # x, y, z + commas
      'for x, y, and z, respectively, the result is', str(result)+'.')  # result + full stop
```

Output for 2, 3, 2: `Based on the values of 2, 3, and 2, for x, y, and z, respectively, the result is 64.`

=== q213
**Part (A)**

Below is a buggy implementation of the function `extract_substrings()`. Identify and correct **ALL** execution and logic errors (i.e., errors that cause the program to behave incorrectly when executed).

The write-up: define a function called `extract_substrings()`. It takes in two parameters, `digit_str` (type: `str`) and `substr_len` (type: `int`), where `digit_str` is a string of digits. It returns a list of strings that are substrings of `digit_str` of length `substr_len`:

- `extract_substrings('228591', 2)` returns `['22', '28', '85', '59', '91']`.
- `extract_substrings('5048', 3)` returns `['504', '048']`.
- `extract_substrings('5048', 5)` returns `[]`.

```python
1  # A buggy implementation of Part A
2
3  def extract_substrings(digit_str, substr_len):
4      list_to_return = []
5
6      for i in range(len(digit_str) - substr_len - 1):
7          list_to_return.extend(digit_str[i : i + 2])
8
9          return list_to_return
```

**Part (B)**

Define a function called `add_substring_numbers()`. It takes in a string of digits, `digit_str`, and returns the sum of all numbers represented by the substrings of `digit_str`. You may assume `digit_str` contains only digits.

You **must** use the function `extract_substrings()` from Part (A) (assuming implemented correctly). You do NOT need to define it, and can assume it is already correctly defined in the same file.

- `add_substring_numbers('5048')` returns `5719`, because 5 + 0 + 4 + 8 + 50 + 4 + 48 + 504 + 48 + 5048 = 5719. The whole string is also a substring of itself.
- `add_substring_numbers('000')` returns `0`.

=== a213
**Part (A)**: errors in `extract_substrings()`

| Ln | Error | Correction |
| 6 | Range stops too early: there are `len - substr_len + 1` start positions. With -1, "228591" gives only 3 substrings. | `for i in range(len(digit_str)-substr_len+1):` |
| 7 | `extend()` adds each character separately ("2", "2", ...) instead of the substring. | `list_to_return.append(...)` |
| 7 | Slice length is hard-coded to 2. | `digit_str[i:i+substr_len]` |
| 9 | `return` is indented inside the loop, so the function returns after the first iteration. | dedent `return list_to_return` |

```python
def extract_substrings(digit_str, substr_len):
    list_to_return=[]  # list of substrings to return
    for i in range(len(digit_str)-substr_len+1):  # every valid start index
        list_to_return.append(digit_str[i:i+substr_len])  # add substring of length substr_len
    return list_to_return  # return after the loop finishes
```

Checks: `('228591', 2)` gives `['22', '28', '85', '59', '91']`; `('5048', 3)` gives `['504', '048']`; `('5048', 5)` gives `[]` (the range of a negative number is empty).

**Part (B)**: `add_substring_numbers()`

```python
def add_substring_numbers(digit_str):
    total=0  # running sum of all substring numbers
    for length in range(1, len(digit_str)+1):  # every substring length, 1 up to the whole string
        for sub in extract_substrings(digit_str, length):  # every substring of that length
            total+=int(sub)  # convert to int and add ('04' -> 4)
    return total  # sum of all substrings
```

Checks: `'5048'` gives 17 + 102 + 552 + 5048 = **5719**; `'000'` gives **0**.

=== q214
Implement a function called `get_close_contacts(case_list, contact_network, degree_separation)` for contact tracing during the COVID-19 outbreak. The three parameters are:

- `case_list` (type: `list`): the names of the people who tested positive for COVID-19 on a given day.
- `contact_network` (type: `dictionary`): describes the people who are close contacts in the recent timeframe. The key is the name of a person, and the value is a list of the names of that person's close contacts.
- `degree_separation` (type: `int`): how far down the contact network the function retrieves names. If it is 1, only the first-degree contacts are included; if it is 2, the first-degree contacts as well as their first-degree contacts (second-degree contacts of the names in `case_list`) are included; and so on. You may assume it is greater than 0.

The function returns the list of names of all people who are close contacts of the names in `case_list`. The list should not include the original names from `case_list` and should only include unique names, in any order.

An example of `contact_network`:

```python
{'Joseph C.': ['Too-Fang K.', 'Ben S.'],
 'Too-Fang K.': ['Joseph C.', 'Ben S.', 'Kenny E.'],
 'Paul L.': ['Kenny E.', 'Stern B.', 'Wei Geng X.'],
 'Nancy C.': ['Kenny E.'],
 'Jacob T.': ['Kenny E.'],
 'Abby R.': ['Kenny E.'],
 'Stern B.': ['Paul L.', 'Irene N.', 'Ralph J.'],
 'Wei Geng X.': ['Paul L.', 'Ralph J.'],
 'Irene N.': ['Stern B.', 'Ben S.'],
 'Ben S.': ['Too-Fang K.', 'Joseph C.', 'Irene N.'],
 'Kenny E.': ['Nancy C.', 'Abby R.', 'Jacob T.', 'Paul L.', 'Too-Fang K.'],
 'Ralph J.': ['Stern B.', 'Wei Geng X.']}
```

Diagram of the example network:

![Diagram of the contact network. Each line joins two people who are close contacts, as listed in the dictionary above.](papers/ctp/network.png)

Using this network:

| Call | Output |
| `get_close_contacts(['Stern B.'], contact_network, 1)` | `['Paul L.', 'Irene N.', 'Ralph J.']` |
| `get_close_contacts(['Stern B.', 'Wei Geng X.'], contact_network, 2)` | `['Paul L.', 'Irene N.', 'Ralph J.', 'Ben S.', 'Kenny E.']` |
| `get_close_contacts(['Irene N.', 'Ben S.'], contact_network, 2)` | `['Stern B.', 'Paul L.', 'Ralph J.', 'Joseph C.', 'Too-Fang K.', 'Kenny E.']` |
| `get_close_contacts(['Sally B.'], contact_network, 4)` | `[]` (`'Sally B.'` is not in the network) |
| `get_close_contacts(['Kenny E.'], contact_network, 2)` | `['Abby R.', 'Nancy C.', 'Jacob T.', 'Paul L.', 'Too-Fang K.', 'Stern B.', 'Wei Geng X.', 'Ben S.', 'Joseph C.']` |

Please include some comments in your code to help us understand your logic.

=== a214
Search one degree at a time: each round looks up the contacts of the people found in the previous round, skipping anyone already in `case_list` or already found.

```python
def get_close_contacts(case_list, contact_network, degree_separation):
    result=[]  # unique close contacts found so far
    current_level=case_list  # people whose contacts we look up this round
    for degree in range(degree_separation):  # one round per degree of separation
        next_level=[]  # new people found in this round
        for name in current_level:  # go through each person at this level
            if name in contact_network:  # skip names not in the network (e.g. 'Sally B.')
                for contact in contact_network[name]:  # each direct contact of this person
                    if contact not in case_list and contact not in result:  # skip cases and duplicates
                        result.append(contact)  # record the new contact
                        next_level.append(contact)  # look up their contacts next round
        current_level=next_level  # move one degree further out
    return result  # all close contacts up to degree_separation
```

All five examples in the paper return the expected names (order may differ, which the question allows). Only adding a contact to `next_level` when it is first found also stops the search from revisiting people, so cycles in the network are not a problem.

=== q215
`q5.py` is a buggy implementation of Question 5 from Lab Test 2. Identify and correct **ALL** execution and logic errors (i.e., errors that cause the program to behave incorrectly when executed). An error has been identified for you as an example in `AnswerSheet.txt`.

The write-up: implement a function called `lookup_names()`. It takes two parameters:

- `family_dictionary_str` (type: `str`): a dictionary of parent-child names in the form of a string.
- `parent_name` (type: `str`): the parent's name to look up in the dictionary.

`family_dictionary_str` has the format `"{'ParentName1':['ChildName1', 'ChildName2', ...], 'ParentName2':['ChildName1', ...], ...}"`. For example:

```python
"{'Joe':['Fanny', 'Kate'], 'Pat':['Tommy', 'Joe', 'Will', 'Nick'], 'Owen':[], 'Vicky':['Harry']}"
```

The function returns the list of children names under `parent_name`. If `parent_name` is not found in the keys of the dictionary, it returns `None`. You may assume valid inputs.

| Call | Output | Note |
| `lookup_names(family_dictionary_str, 'Joe')` | `['Fanny', 'Kate']` | Joe is also a child of Pat, but the function returns the children under the parent Joe. |
| `lookup_names(family_dictionary_str, 'vicky')` | `['Harry']` | The function is NOT case sensitive. |
| `lookup_names(family_dictionary_str, 'Will')` | `None` | |
| `lookup_names(family_dictionary_str, 'Owen')` | `[]` | |

A `q5_test.py` is provided:

```python
import q5

family_dict_str = "{'Joe':['Fanny', 'Kate'], 'Pat':['Tommy', 'Joe', 'Will', 'Nick'], 'Owen':[], 'Vicky':['Harry']}"

result = q5.lookup_names(family_dict_str, 'Owen')
print('Test 1')
print("Expected: []")
print('Actual  :', result)
print()

result = q5.lookup_names(family_dict_str, 'vicky')
print('Test 2')
print("Expected: ['Harry']")
print('Actual  :', result)
print()

result = q5.lookup_names(family_dict_str, 'Will')
print('Test 3')
print("Expected: None")
print('Actual  :', result)
print()

result = q5.lookup_names(family_dict_str, 'Pat')
print('Test 4')
print("Expected: ['Tommy', 'Joe', 'Will', 'Nick']")
print('Actual  :', result)
print()
```

```python
1   # q5.py
2   # spot your errors from this point onwards
3
4   define get_dictionary(family_dictionary_str):
5
6       # this function converts the string of a dictionary into a dictionary.
7
8       # Parameter:
9       #   family_dictionary_str (type: str): a string that contains a dictionary
10
11      # Returns:
12      #    A dictionary based on the string from the parameter
13
14      # Example:
15      #   get_dictionary("{'Annie': ['Ben'], 'Tim': ['Ilsa', 'Gary']}")
16      #   will return the dictionary {'Annie': ['Ben'], 'Tim': ['Ilsa', 'Gary']}
17
18  # initialize variables
19      dict_to_return = {}
20      parent_name = ''
21      child_name = ''
22      # in_str is True when the character ch is inside a name string
23      in_str = False
24      # in_list is True when the character ch is inside a list
25      in_list = False
26
27      # This loops iterates through all characters of the dictionary string one by one
28      for ch in family_dictionary_str:
29
30          # The following block sets the flag that indicates
31          # the start and end of a name string
32          if ch == "'" or in_str == False:
33              in_str = True
34          elif ch == "'":
35              in_str = False
36
37          # The following block builds a parent's or a child's name string
38          elif in_str == True and not in_list:
39              # parent names are stored in all lower case letters in the dictionary
40              parent_name += ch.lower()
41          elif in_str == False and in_list:
42              child_name += ch
43
44          # The following block creates a record in the dictionary
45          # with the parent's name and an empty list for the children's name(s)
46          elif ch == ':':
47              dict_to_return[parent_name] = []
48
49          # The following block sets the flag that indicates
50          # the start and end of the child name list
51          elif ch == '[':
52              in_list = True
53          elif ch == ']':
54              # at the end of the child name list,
55              # the last child name is added to the list
56              if not child_name == '':
57                  dict_to_return[parent_name].extend(child_name)
58
59              # Some variables are reset
60              parent_name = ''
61              child_name = ''
62
63          # The following block checks for the end of
64          # each child's name string and appends the name to the list
65          elif ch == ',' and in_list:
66              dict_to_return[parent_name].append(child_name)
67              child_name = ''
68
69      return dict_to_return
70
71
72  def lookup_names(family_dictionary_str, parent_name):
73
74      # Convert family_dictionary_str to type dictionary
75      family_dict = get_dictionary(family_dictionary_str)
76
77      if parent_name.lower() in family_dict.keys():
78          return family_dict[parent_name]
79      else:
80          return None
```

=== a215
| Ln | Error | Correction |
| 4 | `define` is not a Python keyword (SyntaxError). | `def get_dictionary(family_dictionary_str):` |
| 32 | With `or`, ANY character sets `in_str` to True whenever `in_str` is False, so every character is treated as part of a name. A name should only start on an opening quote. | `if ch=="'" and in_str==False:` |
| 41 | Child names should be built when we ARE inside a string and inside a list. | `elif in_str==True and in_list:` |
| 57 | `extend()` adds the child name character by character. | `dict_to_return[parent_name].append(child_name)` |
| 61 | `in_list` is never reset at `]`, so the next parent name (e.g. Pat) is treated as a child name. | add after Ln 61: `in_list=False` |
| 78 | Keys are stored in lower case (Ln 40), so looking up with the original case fails (KeyError for mixed case). | `return family_dict[parent_name.lower()]` |

One of these is given as the worked example in `AnswerSheet.txt`. Corrected code (comments trimmed):

```python
def get_dictionary(family_dictionary_str):
    dict_to_return={}  # dictionary to build
    parent_name=''  # current parent name being built
    child_name=''  # current child name being built
    in_str=False  # True while inside a quoted name
    in_list=False  # True while inside [ ]
    for ch in family_dictionary_str:  # go through each character
        if ch=="'" and in_str==False:  # opening quote
            in_str=True  # start of a name
        elif ch=="'":  # closing quote
            in_str=False  # end of a name
        elif in_str==True and not in_list:  # inside a parent name
            parent_name+=ch.lower()  # store parent names in lower case
        elif in_str==True and in_list:  # inside a child name
            child_name+=ch  # build the child name
        elif ch==':':  # end of a key
            dict_to_return[parent_name]=[]  # new entry with empty child list
        elif ch=='[':  # start of child list
            in_list=True  # now inside the list
        elif ch==']':  # end of child list
            if not child_name=='':  # list was not empty
                dict_to_return[parent_name].append(child_name)  # add the last child
            parent_name=''  # reset for the next parent
            child_name=''  # reset for the next child
            in_list=False  # left the list (missing in the buggy version)
        elif ch==',' and in_list:  # comma between children
            dict_to_return[parent_name].append(child_name)  # add this child
            child_name=''  # reset for the next child
    return dict_to_return  # finished dictionary

def lookup_names(family_dictionary_str, parent_name):
    family_dict=get_dictionary(family_dictionary_str)  # convert string to dictionary
    if parent_name.lower() in family_dict.keys():  # case-insensitive check
        return family_dict[parent_name.lower()]  # look up with the lower-case key
    else:  # parent not found
        return None  # as required
```

All four `q5_test.py` tests pass: Owen gives `[]`, vicky gives `['Harry']`, Will gives `None`, Pat gives `['Tommy', 'Joe', 'Will', 'Nick']` (and Joe gives `['Fanny', 'Kate']`).
