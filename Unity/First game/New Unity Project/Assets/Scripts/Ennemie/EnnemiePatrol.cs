using UnityEditor.U2D;
using UnityEngine;

public class EnnemiePatrol : MonoBehaviour
{
    public float speed = 2f;              // Vitesse de déplacement
    public Transform[] wayPoint;          // Liste des points de patrouille
    public Transform target;
    public SpriteRenderer spriteRenderer;

    private int destpoint = 0;
    // Start is called once before the first execution of Update after the MonoBehaviour is created
    void Start()
    {
        target = wayPoint[0];
        spriteRenderer.flipX = false;
    }

    // Update is called once per frame
    void Update()
    {
        if (wayPoint.Length == 0) return;

        // Direction vers le point cible
        Vector3 dir = target.position - transform.position;

        // Déplacement avec Translate
        transform.Translate(dir.normalized * speed * Time.deltaTime, Space.World);

        // Debug pour voir la distance
        Debug.Log(dir.normalized * speed * Time.deltaTime);
        // Si proche du point, changer la cible
        if (Vector3.Distance(transform.position, target.position) < 0.3f)
        {
            destpoint = (destpoint + 1) % wayPoint.Length;
            target = wayPoint[destpoint];
            spriteRenderer.flipX = !spriteRenderer.flipX;
        }
        if (dir.x < -0.3f)
        {
            spriteRenderer.flipX = true;
        }
        else if (dir.x > 0.3f)
        {
            spriteRenderer.flipX = false;
        }

    }
}
