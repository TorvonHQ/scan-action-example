using System.Security.Cryptography;

// Demo code for the scanner. Do not copy it into a real project.
public class TokenService
{
    public RSA NewKey() => RSA.Create(2048);

    public byte[] LegacyHash(byte[] data) => MD5.HashData(data);
}
