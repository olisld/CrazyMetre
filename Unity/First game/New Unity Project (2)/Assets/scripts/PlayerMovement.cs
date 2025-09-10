using UnityEngine;

public class PlayerMovement : MonoBehaviour
{
    public float speed = 2f;
    public float forceSaut = 4f;
    // public float rotationSpeed = 5f;

    private Rigidbody2D rb;

    // Start is called once before the first execution of Update after the MonoBehaviour is created
    void Start()
    {
        rb = GetComponent<Rigidbody2D>();
    }

    // Update is called once per frame
    void Update()
    {
        // Mouvement horizontale constant du player
        rb.linearVelocity = new Vector2(speed, rb.linearVelocity.y);
        // Saut lorsque la touche espace est appliquer
        if (Input.GetButtonDown("Jump"))
        {
            rb.linearVelocity = new Vector2(rb.linearVelocity.x, forceSaut);
        }
        // Rotation de l'oiseau en fonction de sa vitesse verticale
        float angle = Mathf.Clamp(rb.linearVelocity.y * 10f, -90f, 45f);
        transform.rotation = Quaternion.Euler(0, 0, angle);

        // Rotation plus smooth avec LerpAngle
        // float targetAngle = Mathf.Clamp(rb.linearVelocity.y * 10f, -90f, 45f);
        // float currentAngle = transform.eulerAngles.z;
        // float smoothAngle = Mathf.LerpAngle(currentAngle, targetAngle, rotationSpeed * Time.deltaTime);
        // // smoothAngle = Mathf.Clamp(smoothAngle, -90f, 45f);
        // Debug.Log(smoothAngle);
        // transform.rotation = Quaternion.Euler(0, 0, smoothAngle);

    }
    void OnCollisionEnter2D(Collision2D collision)
    {
        if (collision.gameObject.CompareTag("Ground"))
        {

            Debug.Log("Game Over");

        }
    }
}
