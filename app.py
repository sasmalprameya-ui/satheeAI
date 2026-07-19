from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/')
def splash():
    return render_template('splash.html')

@app.route('/profile')
def profile():
    return render_template('profile.html')

@app.route("/verification")
def verification():
    return render_template("verification.html")    

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/safePlaces')
def safePlaces():
    return render_template('safePlaces.html')

@app.route('/routes')
def routes():
    return render_template('routes.html')

@app.route('/community')
def community():
    return render_template('community.html')

@app.route('/emergency')
def emergency():
    return render_template('emergency.html')


if __name__ == "__main__":
    app.run(debug=True)