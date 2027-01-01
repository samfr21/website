#code for calculator 
num1=int(input("Emter your first no :-"))
num2=int(input("Emter your second no :-"))
add=num1+num2
sub=num1-num2
div=num1/num2
mul=num1*num2
enter=input("select what you wanna do :-")
if enter=="add":
    print(add)

elif enter=="sub":
    print(sub)

elif enter=="div":
    print(div)

elif enter=="mul":
    print(mul)

else:
    print("Wrong spealling ")