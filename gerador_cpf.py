import random

def generate_cpf(formatted=False):
    # Generate the first 9 digits
    cpf = [random.randint(0, 9) for _ in range(9)]

    # Calculate first check digit
    sum1 = sum([(10 - i) * cpf[i] for i in range(9)])
    digit1 = (sum1 * 10) % 11
    digit1 = 0 if digit1 == 10 else digit1
    cpf.append(digit1)

    # Calculate second check digit
    sum2 = sum([(11 - i) * cpf[i] for i in range(10)])
    digit2 = (sum2 * 10) % 11
    digit2 = 0 if digit2 == 10 else digit2
    cpf.append(digit2)

    if formatted:
        return "{}.{}.{}-{}".format(
            ''.join(map(str, cpf[:3])),
            ''.join(map(str, cpf[3:6])),
            ''.join(map(str, cpf[6:9])),
            ''.join(map(str, cpf[9:]))
        )
    else:
        return ''.join(map(str, cpf))

# Example usage:
print(generate_cpf())           # e.g., 12345678909
print(generate_cpf(True))       # e.g., 123.456.789-09