@namespace
class SpriteKind:
    LeftPaddles = SpriteKind.create()
    rightPaddles = SpriteKind.create()

def on_on_overlap(sprite, otherSprite):
    sprite.vx = sprite.vx * -1
    info.player2.change_score_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.rightPaddles, on_on_overlap)

def create_Ball():
    global Ball
    Ball = sprites.create(assets.image("""
        Orb
        """), SpriteKind.player)
    Ball.set_velocity(100, 100)
    Ball.set_bounce_on_wall(True)
    Ball.y = randint(0, 120)
def create_Left_Paddle():
    global leftPaddle
    leftPaddle = sprites.create(assets.image("""
            Left Paddle
            """),
        SpriteKind.LeftPaddles)
    controller.move_sprite(leftPaddle, 0, 150)
    leftPaddle.left = 0
    leftPaddle.set_stay_in_screen(True)

def on_on_overlap2(sprite2, otherSprite2):
    sprite2.vx = sprite2.vx * -1
    info.change_score_by(1)
sprites.on_overlap(SpriteKind.player, SpriteKind.LeftPaddles, on_on_overlap2)

def create_Right_Paddle():
    global rightPaddle
    rightPaddle = sprites.create(assets.image("""
            Right Paddle
            """),
        SpriteKind.rightPaddles)
    controller.move_sprite(rightPaddle, 0, 150)
    rightPaddle.right = 160
    rightPaddle.set_stay_in_screen(True)
rightPaddle: Sprite = None
leftPaddle: Sprite = None
Ball: Sprite = None
blockSettings.write_number("Close", 70)
print("Hello!")
console.log_value("Z", 90)
create_Ball()
create_Left_Paddle()
create_Right_Paddle()