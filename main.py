from flask import Flask, render_template

app = Flask(__name__)




# --- ROUTES  --- -------------------------------------------------------------

@app.route('/')
def home():
    cars = [
        {
            'name': 'bmw m3',
            'image': '1.jpg',
            'rent_price': '2000 / 30', 
            'buy_price': 24000,
            'car_text': 'This is a BMW M3.'
        },
        {
            'name': 'chevrolet camaro',
            'image': '2.jpg',
            'rent_price': '4000 / 30', 
            'buy_price': 22000,
            'car_text': 'This is a Chevrolet Camaro.'
        },
        {
            'name': 'Ford Mustang', 
            'image': '3.jpg',
            'rent_price': '5000 / 30', 
            'buy_price': 31000,
            'car_text': 'This is a Ford Mustang.'
        }
    ]   

    return render_template('index.html', cars=cars)


if __name__ == '__main__':
    app.run(debug=True) 

