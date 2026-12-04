# AWS S3 off-site SQLite backups

This is a deployment design only. No AWS account, bucket, IAM principal, credentials, or paid resource has been created. The application does not upload to S3 yet; implement that only after an approved bucket, region, and private credentials are configured.

## Proposed bucket configuration

- Use a private, general-purpose S3 bucket in a user-approved region.
- Keep S3 Block Public Access enabled and require TLS with a bucket-policy deny for `aws:SecureTransport=false`.
- Enable bucket versioning. The application should upload immutable, timestamped keys under `study-hub/backups/YYYY/MM/DD/`; it should not overwrite or delete backup objects.
- Enable S3-managed server-side encryption (SSE-S3). Consider SSE-KMS only if required; KMS adds key-management and request costs.
- Use S3 Standard with a 35-day object lifecycle expiry as a starting point. Expire noncurrent versions after 30 days. Avoid archive transitions until restore latency and minimum storage-duration costs are acceptable.
- Keep local and S3 backup retention coordinated. The existing local snapshots retain 14 days; the proposed S3 retention adds a longer off-site recovery window.

## Least-privilege access

Use a dedicated application identity and store its credentials only in the hosting provider's secret manager. Do not put credentials in this repository or send them through chat. Prefer short-lived workload identity when available; otherwise use a dedicated IAM user access key, scoped to this bucket and backup prefix, and rotate it.

The application identity needs only object upload and read-back verification on the backup prefix. Do not grant bucket administration, `s3:DeleteObject`, ACL changes, or public-access configuration. A separate recovery operator identity should have read/list access to the backup prefix and no write/delete permission.

Example application policy template (replace the bucket placeholder privately before use):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "WriteAndVerifyStudyHubBackups",
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:GetObject"],
      "Resource": "arn:aws:s3:::<BUCKET-NAME>/study-hub/backups/*"
    }
  ]
}
```

The app's upload implementation should verify the uploaded object by downloading it to a temporary path, then run SQLite integrity and foreign-key checks before marking that backup successful. A restore test should download to a temporary database, validate it, and exercise the app against that temporary copy. It must never overwrite the existing local or production database during a test.

## Cost estimate and approval boundary

AWS S3 is usage-priced, with storage, requests, data transfer, and optional encryption/management features billed separately. Using the current local database size of about 832 KiB only as a rough sizing example, one approximately 1 MiB snapshot per day with 35-day retention is roughly 35 MiB of current objects. In a common S3 Standard region this should be well below US$0.01/month for storage and a few dozen PUT requests, before taxes, restore/download transfer, optional KMS, and any larger production database. This is an estimate, not a quote; the region and real production database size are not known. Use the [AWS Pricing Calculator](https://calculator.aws/) and current [Amazon S3 pricing](https://aws.amazon.com/s3/pricing/) before creating the bucket or enabling uploads.

No bucket or IAM resources have been created. Obtain explicit cost approval first. Then create/configure the bucket and IAM identity, place credentials privately in Render, implement upload, and test upload/download/integrity/restore against a temporary database before production use.
